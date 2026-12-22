/* Never this PC or the home network (12-17 sweep). A web address is only fetched when every address its name points
 * to is a public one: the name is looked up first (all its addresses) and private, loopback, link-local, CGNAT and
 * local IPv6 ranges are refused, IPv4 written inside IPv6 too. Redirects are followed by hand, each new address
 * checked the same way, at most 5 of them. */
const dns = require("dns");
const net = require("net");

const NAME_BLOCK = /^(localhost|.*\.localhost|.*\.local|.*\.lan|.*\.internal|.*\.home\.arpa)$/i;

function v4Home(ip) {
  const p = ip.split(".").map(Number);
  if (p.length !== 4 || p.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return true;
  const [a, b] = p;
  return a === 0 || a === 10 || a === 127 || a >= 224 ||                  // this network, private, loopback, multicast and reserved
    (a === 169 && b === 254) ||                                         // link-local
    (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ||    // private
    (a === 100 && b >= 64 && b <= 127) ||                               // CGNAT
    (a === 192 && b === 0 && p[2] === 0) || (a === 198 && (b === 18 || b === 19));   // IETF and benchmark ranges
}

// the 8 groups of an IPv6 address as numbers (null if it is not one)
function v6Groups(ip) {
  ip = ip.replace(/^\[|\]$/g, "").replace(/%.*$/, "");
  let tail = [];
  const m = ip.match(/^(.*:)(\d+\.\d+\.\d+\.\d+)$/);        // dotted IPv4 at the end (::ffff:a.b.c.d)
  if (m) {
    const q = m[2].split(".").map(Number);
    if (q.some((n) => n > 255)) return null;
    tail = [(q[0] << 8) | q[1], (q[2] << 8) | q[3]];
    ip = m[1].endsWith("::") ? m[1] : m[1].slice(0, -1);
  }
  const halves = ip.split("::");
  if (halves.length > 2) return null;
  const part = (s) => (s ? s.split(":").map((h) => (/^[0-9a-f]{1,4}$/i.test(h) ? parseInt(h, 16) : NaN)) : []);
  const head = part(halves[0]), rest = halves.length === 2 ? part(halves[1]) : [];
  const fill = 8 - head.length - rest.length - tail.length;
  if (halves.length === 1 ? fill !== 0 : fill < 0) return null;
  const g = [...head, ...Array(halves.length === 2 ? fill : 0).fill(0), ...rest, ...tail];
  return g.length === 8 && g.every((n) => Number.isInteger(n)) ? g : null;
}

function v6Home(ip) {
  const g = v6Groups(ip);
  if (!g) return true;
  const top = g.slice(0, 6), v4 = `${g[6] >> 8}.${g[6] & 255}.${g[7] >> 8}.${g[7] & 255}`;
  if (g.every((n) => n === 0)) return true;                                      // ::
  if (g.slice(0, 7).every((n) => n === 0) && g[7] === 1) return true;            // ::1
  if (top.slice(0, 5).every((n) => n === 0) && g[5] === 0xffff) return v4Home(v4);   // ::ffff:a.b.c.d (IPv4-mapped)
  if (top.every((n) => n === 0)) return v4Home(v4);                           // ::a.b.c.d (old IPv4-compatible)
  if (g[0] === 0x64 && g[1] === 0xff9b) return v4Home(v4);                   // 64:ff9b::a.b.c.d (NAT64)
  if (g[0] === 0x2002) return v4Home(`${g[1] >> 8}.${g[1] & 255}.${g[2] >> 8}.${g[2] & 255}`);   // 6to4
  if ((g[0] & 0xfe00) === 0xfc00) return true;                                   // fc00::/7 unique local
  if ((g[0] & 0xffc0) === 0xfe80 || (g[0] & 0xffc0) === 0xfec0) return true;     // link-local, old site-local
  if ((g[0] & 0xff00) === 0xff00) return true;                                   // multicast
  if (g[0] === 0x2001 && g[1] === 0x0db8) return true;                           // documentation
  return false;
}

/** true when this IP address (v4 or v6, brackets allowed) is not a public one */
function privateIp(ip) {
  ip = String(ip || "").replace(/^\[|\]$/g, "");
  const kind = net.isIP(ip.replace(/%.*$/, ""));
  if (kind === 4) return v4Home(ip);
  if (kind === 6) return v6Home(ip);
  return true;
}

/** the address is http(s), has a real-looking name, and that name is not a local one (no look-up yet) */
function urlShape(u) {
  try {
    const x = new URL(u);
    if (!/^https?:$/.test(x.protocol) || x.username || x.password) return false;
    const h = x.hostname.replace(/^\[|\]$/g, "");
    if (net.isIP(h)) return !privateIp(h);
    return h.includes(".") && !NAME_BLOCK.test(h.replace(/\.$/, ""));
  } catch { return false; }
}

/** looks the name up (every address it has) and says whether all of them are public */
async function hostIsPublic(host, lookup = dns.promises.lookup) {
  host = String(host || "").replace(/^\[|\]$/g, "");
  if (net.isIP(host)) return !privateIp(host);
  let list;
  try { list = await lookup(host, { all: true, verbatim: true }); } catch { return false; }
  return Array.isArray(list) && list.length > 0 && list.every((a) => !privateIp(a.address));
}

/** the address is public in shape and in what its name points to */
async function publicUrlChecked(u, lookup) {
  return urlShape(u) && hostIsPublic(new URL(u).hostname, lookup);
}

/** fetch that refuses non-public addresses on every hop; returns { res, url } or { error: "bad-url" | "too-many-redirects" } */
async function safeFetch(url, init, opts = {}) {
  // Node's own fetch: Electron's net.fetch gives no way to see a redirect's new address before it is followed
  const doFetch = opts.fetch || fetch, lookup = opts.lookup, hops = opts.maxHops == null ? 5 : opts.maxHops;
  for (let hop = 0; ; hop++) {
    if (!(await publicUrlChecked(url, lookup))) return { error: "bad-url", url };
    const res = await doFetch(url, { ...init, redirect: "manual" });
    const loc = res.status >= 300 && res.status < 400 && res.headers.get("location");
    if (!loc) return { res, url };
    try { await res.body?.cancel(); } catch {}
    if (hop >= hops) return { error: "too-many-redirects", url };
    try { url = new URL(loc, url).toString(); } catch { return { error: "bad-url", url }; }
  }
}

module.exports = { privateIp, urlShape, hostIsPublic, publicUrlChecked, safeFetch };
