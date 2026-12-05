/* aGoldenFinder: give it a picture (a repost, a screenshot, a crop, an edited copy, or a link) and it looks for the
 * biggest, sharpest copy on the web.
 *
 * How: the picture is handed to several reverse image search engines, each in its own hidden browser window inside
 * the app. Every web address on their results pages is collected. Addresses that look like pictures are downloaded
 * and compared with yours (a small fingerprint of light and dark, so size and file type don't matter); the pages
 * that show the picture are opened too and the pictures on them are checked the same way. What matches is listed,
 * biggest first. Nothing is uploaded anywhere except to the search engines you leave switched on. */
"use strict";
const DESK = NATIVE.kind === "e", PHONE = NATIVE.kind === "a";
if (DESK) $("winCard").hidden = false;      // Settings → Window: the tray and start switches (Windows and Linux)
const enc = encodeURIComponent;
const plain = (e) => String((e && e.message) || e || "Something went wrong.").replace(/^Error:\s*/, "");
let toastTimer = 0;
function toast(text, bad, ms) { const t = $("toast"); t.textContent = text; t.className = bad ? "bad" : ""; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), ms || 3500); }

/* ---------------------------------------------------------------- settings */
const ENGINES = [
  { id: "yandex", name: "Yandex", hint: "Often the best at listing other sizes of the same picture.",
    byUrl: (u) => "https://yandex.com/images/search?rpt=imageview&url=" + enc(u),
    post: () => ({ action: "https://yandex.com/images/search?rpt=imageview", fileField: "upfile" }) },
  { id: "google", name: "Google Lens", hint: "The widest index; good at finding the pages a picture sits on.",
    byUrl: (u) => "https://lens.google.com/uploadbyurl?url=" + enc(u),
    post: () => ({ action: "https://lens.google.com/v3/upload", fileField: "encoded_image" }) },
  { id: "bing", name: "Bing", hint: "Lists pages that hold the picture, with their sizes.",
    byUrl: (u) => "https://www.bing.com/images/search?view=detailv2&iss=sbi&form=SBIVSP&sbisrc=UrlPaste&q=imgurl:" + enc(u),
    post: () => ({ action: "https://www.bing.com/images/search?view=detailv2&iss=sbiupload&FORM=SBIVSP&sbisrc=ImgDropper", fields: { imgurl: "", cbir: "sbi", imageBin: "@b64" } }) },
  { id: "tineye", name: "TinEye", hint: "Exact copies only, sorted by size.",
    // TinEye's search page no longer takes a picture sent to it (it answers 405): its own results address does, and lists the matches
    byUrl: (u) => "https://tineye.com/api/v1/result_json/?sort=size&order=desc&url=" + enc(u),
    post: () => ({ action: "https://tineye.com/api/v1/result_json/?sort=size&order=desc", fileField: "image" }) },
  { id: "saucenao", name: "SauceNAO", hint: "Drawings, anime and game art.", art: true,
    byUrl: (u) => "https://saucenao.com/search.php?db=999&url=" + enc(u),
    post: () => ({ action: "https://saucenao.com/search.php", fileField: "file", fields: { db: "999" } }) },
  { id: "iqdb", name: "IQDB", hint: "Anime and art boards.", art: true,
    byUrl: (u) => "https://iqdb.org/?url=" + enc(u),
    post: () => ({ action: "https://iqdb.org/", fileField: "file" }) },
  // added 2026-12-04 (off until switched on in Settings): two engines with their own index.
  // ascii2d was tried and taken out the same day: its "are you a person" check keeps coming back inside the app, so it could never answer.
  { id: "baidu", name: "Baidu", hint: "A different index (Chinese sites, wallpapers, reposts the others never list). New: may ask for a robot check more often.",
    byUrl: (u) => "https://graph.baidu.com/details?isfromtusoupc=1&tn=pc&carousel=0&image=" + enc(u),
    post: () => ({ action: "https://graph.baidu.com/upload", fileField: "image", fields: { tn: "pc", from: "pc", image_source: "PC_UPLOAD_FILE" } }) },
  { id: "sogou", name: "Sogou", hint: "Another different index, good at wallpaper and picture sites. New.",
    byUrl: (u) => "https://pic.sogou.com/ris?query=" + enc(u) + "&flag=1&drag=0",
    post: () => ({ action: "https://pic.sogou.com/pic/upload_pic.jsp", fileField: "pic_path" }) },
];
const OPT = Object.assign({ pages: false, loose: false, small: false, auto: false, save: false, depth: "normal", sort: "size", ai: false, hist: false, mirror: false, crop: false, hide: [] }, store.get("opt", {}));
OPT.eng = Object.assign({ yandex: false, google: false, bing: false, tineye: false, saucenao: false, iqdb: false, baidu: false, sogou: false }, OPT.eng || {});
delete OPT.eng.ascii2d;
if (!Array.isArray(OPT.hide)) OPT.hide = [];
const saveOpt = () => store.set("opt", OPT);
const DEPTH = { quick: { imgs: 70, pages: 8, per: 8, label: "Quick" }, normal: { imgs: 240, pages: 30, per: 12, label: "Normal" }, deep: { imgs: 700, pages: 90, per: 20, label: "Deep" } };

/* ---------------------------------------------------------------- the app around the page */
async function grab(url, o) {
  o = o || {};
  try {
    if (DESK) { const r = (await window.native.grab(url, o)) || { ok: false }; if (r.ok) { r.bytes = r.data instanceof Uint8Array ? r.data : new Uint8Array(r.data); delete r.data; } return r; }
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), o.timeout || 20000), max = o.max || 30e6;
    try {
      const res = await fetch(url, { signal: ctl.signal });
      const type = (res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase(), final = (PHONE && res.headers.get("X-Final-Url")) || (!PHONE && res.url) || url;
      if (!res.ok) return { ok: false, status: res.status, type, url: final };
      const reader = res.body.getReader(), parts = []; let got = 0;
      for (;;) { const { done, value } = await reader.read(); if (done) break; got += value.length; parts.push(value); if (got > max) { try { await reader.cancel(); } catch (e) {} if (!o.cut) return { ok: false, error: "too-big", type, url: final }; break; } }
      const bytes = new Uint8Array(got); let at = 0; for (const p of parts) { bytes.set(p, at); at += p.length; }
      return { ok: true, status: res.status, type, url: final, bytes };
    } finally { clearTimeout(timer); }
  } catch (e) { return { ok: false, error: "network" }; }
}
function engineSearch(id, job) {
  if (DESK) return window.native.engineSearch(id, job).catch((e) => ({ ok: false, error: plain(e) }));
  if (PHONE && window.AndroidNative.engineSearch) return callAndroid("engineSearch", [id, JSON.stringify(job)], 75000).then((r) => r || { ok: false, error: "no answer" });
  return Promise.resolve({ ok: false, error: "Searching works in the Windows and Android apps." });
}
function engineShow(id) { if (DESK) window.native.engineShow(id); else if (PHONE && window.AndroidNative.engineShow) window.AndroidNative.engineShow(id); }
function openUrl(u) { if (DESK) window.native.openUrl(u); else window.open(u, "_blank"); }
async function copyText(t) {
  if (DESK) { await window.native.copyText(t); return; }
  if (PHONE && window.AndroidNative.copyText) { window.AndroidNative.copyText(t); return; }
  await navigator.clipboard.writeText(t);
}

/* ---------------------------------------------------------------- pictures: decode, shrink, fingerprint */
async function decode(blob) {
  try { return await createImageBitmap(blob); }
  catch (e) {
    const url = URL.createObjectURL(blob);
    try { return await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error("not a picture")); im.src = url; }); }
    finally { setTimeout(() => URL.revokeObjectURL(url), 30000); }
  }
}
const dimsOf = (im) => ({ w: im.naturalWidth || im.width, h: im.naturalHeight || im.height });
function shrink(im, long) {
  const { w, h } = dimsOf(im), k = Math.min(1, long / Math.max(w, h)), c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
  const g = c.getContext("2d", { willReadFrequently: true }); g.imageSmoothingQuality = "high";
  if (k < 0.5) {                                 // big pictures: halve in steps, so fine patterns don't turn into noise
    let cur = im, cw = w, ch = h;
    while (cw * 0.5 > c.width * 1.2) { const t = document.createElement("canvas"); cw = Math.round(cw / 2); ch = Math.round(ch / 2); t.width = cw; t.height = ch; const tg = t.getContext("2d"); tg.imageSmoothingQuality = "high"; tg.drawImage(cur, 0, 0, cw, ch); cur = t; }
    g.drawImage(cur, 0, 0, c.width, c.height);
  } else g.drawImage(im, 0, 0, c.width, c.height);
  return c;
}
/** A small grey copy (long side 96) with a summed table, so any window of it can be averaged at once. */
function mini(im) {
  const c = shrink(im, 96), w = c.width, h = c.height, d = c.getContext("2d").getImageData(0, 0, w, h).data;
  const sat = new Float64Array((w + 1) * (h + 1));
  for (let y = 0; y < h; y++) { let row = 0; for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, a = d[i + 3] / 255; row += (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) * a + 255 * (1 - a); sat[(y + 1) * (w + 1) + x + 1] = sat[y * (w + 1) + x + 1] + row; } }
  return { w, h, sat };
}
const HW = 16, HH = 16;
/** Fingerprint of a window of a mini: 16 x 16 "is this cell darker than the one to its right" answers (256 bits). */
function hashOf(m, x0, y0, ww, hh, flip) {
  x0 = x0 || 0; y0 = y0 || 0; ww = ww || m.w; hh = hh || m.h;
  const W1 = m.w + 1, cells = new Float64Array((HW + 1) * HH), cw = ww / (HW + 1), ch = hh / HH;
  for (let r = 0; r < HH; r++) for (let c = 0; c <= HW; c++) {
    const cc = flip ? HW - c : c;
    let xa = Math.floor(x0 + cc * cw), xb = Math.ceil(x0 + (cc + 1) * cw), ya = Math.floor(y0 + r * ch), yb = Math.ceil(y0 + (r + 1) * ch);
    xa = Math.max(0, Math.min(m.w - 1, xa)); xb = Math.max(xa + 1, Math.min(m.w, xb)); ya = Math.max(0, Math.min(m.h - 1, ya)); yb = Math.max(ya + 1, Math.min(m.h, yb));
    cells[r * (HW + 1) + c] = (m.sat[yb * W1 + xb] - m.sat[ya * W1 + xb] - m.sat[yb * W1 + xa] + m.sat[ya * W1 + xa]) / ((xb - xa) * (yb - ya));
  }
  const out = new Uint32Array(8);
  for (let r = 0; r < HH; r++) for (let c = 0; c < HW; c++) if (cells[r * (HW + 1) + c] < cells[r * (HW + 1) + c + 1]) { const b = r * HW + c; out[b >> 5] |= 1 << (b & 31); }
  return out;
}
function ham(a, b) { let n = 0; for (let i = 0; i < 8; i++) { let v = a[i] ^ b[i]; v -= (v >>> 1) & 0x55555555; v = (v & 0x33333333) + ((v >>> 2) & 0x33333333); n += (((v + (v >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; } return n; }
/** Best window of `big` (shape ar = w/h) matching hash `h`: a coarse sweep of sizes and places, then two finer passes. */
function findWindow(big, ar, h) {
  const fullW = Math.min(big.w, big.h * ar);
  let best = { d: 999 };
  const tryAt = (s, fx, fy) => { const ww = fullW * s, hh = ww / ar; if (ww < 14 || hh < 14) return; const x = (big.w - ww) * fx, y = (big.h - hh) * fy, d = ham(h, hashOf(big, x, y, ww, hh)); if (d < best.d) best = { d, s, fx, fy }; };
  for (const s of [1, 0.92, 0.84, 0.76, 0.68, 0.6, 0.52, 0.45, 0.38]) for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) tryAt(s, i / 6, j / 6);
  for (let pass = 0, step = 1 / 12, ss = 0.04; pass < 2 && best.d < 110; pass++, step /= 2, ss /= 2) {
    const b = best;
    for (const ds of [-ss, 0, ss]) for (const dx of [-step, 0, step]) for (const dy of [-step, 0, step]) { const s = b.s + ds, fx = b.fx + dx, fy = b.fy + dy; if (s > 0.3 && s <= 1 && fx >= 0 && fx <= 1 && fy >= 0 && fy <= 1) tryAt(s, fx, fy); }
  }
  return best;
}
const T_SAME = 30, T_CROP = 42, T_EDIT = 62;    // of 256: unrelated pictures land around 110 to 130
/** How candidate `c` relates to the input `a` (both minis): null when it isn't the same picture. */
function relate(a, c) {
  const arA = a.w / a.h, arC = c.w / c.h, close = Math.abs(arA - arC) / arA < 0.045;
  const hc = hashOf(c), d0 = ham(a.hash, hc);
  if (close && d0 <= T_SAME) return { kind: "same", d: d0 };
  const d1 = ham(a.flip, hc);
  if (close && d1 <= T_SAME) return { kind: "mirror", d: d1 };
  if (!OPT.loose) return null;
  const wide = findWindow(c, arA, a.hash);          // yours is a part of this one
  if (wide.d <= T_CROP && (wide.s < 0.97 || !close)) return { kind: "wider", d: wide.d, part: wide.s };
  const part = findWindow(a, arC, hc);              // this one is a part of yours
  if (part.d <= T_CROP && (part.s < 0.97 || !close)) return { kind: "part", d: part.d, part: part.s };
  if (Math.abs(arA - arC) / arA < 0.13 && Math.min(d0, wide.d, part.d) <= T_EDIT) return { kind: "edited", d: Math.min(d0, wide.d, part.d) };
  return null;
}
/** Was this bigger copy blown up from a small one? A real picture keeps detail at every scale; an enlarged one has
 *  almost none at its finest scales. Measured on a 512 px piece from the middle: how much is lost by halving it
 *  (e1), by halving that again (e2) and again (e3). A hint, not proof (sharpened or AI-enlarged copies pass). */
function enlarged(im) {
  try {
    const { w, h } = dimsOf(im), n = Math.min(512, w, h) & ~7; if (n < 96) return null;
    const mk = (src, sx, sy, sw, sh, size) => { const c = document.createElement("canvas"); c.width = c.height = size; const g = c.getContext("2d", { willReadFrequently: true }); g.imageSmoothingQuality = "high"; g.drawImage(src, sx, sy, sw, sh, 0, 0, size, size); return c; };
    const lum = (c) => { const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data, o = new Float32Array(d.length / 4); for (let i = 0; i < o.length; i++) o[i] = d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114; return o; };
    const band = (c) => { const s = c.width, half = mk(c, 0, 0, s, s, s / 2), back = mk(half, 0, 0, s / 2, s / 2, s), A = lum(c), B = lum(back); let t = 0; for (let i = 0; i < A.length; i++) t += Math.abs(A[i] - B[i]); return [t / A.length, half]; };
    const [e1, h1] = band(mk(im, (w - n) >> 1, (h - n) >> 1, n, n, n)), [e2, h2] = band(h1), [e3] = band(h2);
    const fall = (e1 / Math.max(e2, 0.01)) * (e2 / Math.max(e3, 0.01));
    return { e1, fall, soft: fall < 0.42 && e1 < 0.75 };
  } catch (e) { return null; }
}
function thumbUrl(im, long) { try { return shrink(im, long || 420).toDataURL("image/jpeg", 0.82); } catch (e) { return ""; } }

/* ---------------------------------------------------------------- web addresses: which are pictures, and their bigger versions */
const SKIP_HOST = /(^|\.)(google\.[a-z.]{2,6}|gstatic\.com|googleapis\.com|googletagmanager\.com|google-analytics\.com|doubleclick\.net|yandex\.[a-z.]{2,6}|yandex\.net|yastatic\.net|ya\.ru|bing\.com|bing\.net|microsoft\.com|msn\.com|live\.com|tineye\.com|saucenao\.com|iqdb\.org|w3\.org|schema\.org|gravatar\.com|youtube\.com|youtu\.be|apple\.com|mozilla\.org|cloudflare\.com|cloudflareinsights\.com|facebook\.net|recaptcha\.net|hcaptcha\.com|adobe\.com|amazon-adsystem\.com|scorecardresearch\.com)$/i;
const IMG_EXT = /\.(jpe?g|jfif|png|webp|gif|avif|bmp|tiff?)(?:$|[?#:!&])/i;
const IMG_HOST = /(^|\.)(pbs\.twimg\.com|i\.redd\.it|preview\.redd\.it|i\.imgur\.com|i\.pinimg\.com|media\.tumblr\.com|upload\.wikimedia\.org|live\.staticflickr\.com|cdn\.discordapp\.com|media\.discordapp\.net|images-wixmp-[a-z0-9]+\.wixmp\.com|cdn[ab]?\.artstation\.com|img\.ifunny\.co|img-9gag-fun\.9cache\.com|i\.ytimg\.com|images\.unsplash\.com|[a-z0-9-]+\.googleusercontent\.com|blogger\.googleusercontent\.com|[a-z0-9]+\.bp\.blogspot\.com)$/i;
const JUNK = /favicon|sprite|\/emoji|\/emote|\/icons?\/|avatar|logo|badge|placeholder|spacer|pixel\.gif|blank\.gif|loading|\/flags?\/|smil(e|ies)|\.svg(?:$|\?)|\.ico(?:$|\?)|\/ads?\/|banner/i;
function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } }
function looksImage(u) { try { const x = new URL(u); return IMG_EXT.test(x.pathname) || IMG_HOST.test(x.hostname) || /[?&](format|fm)=(jpe?g|png|webp)/i.test(x.search); } catch (e) { return false; } }
function skipped(u) { try { const x = new URL(u); return SKIP_HOST.test(x.hostname) && !/googleusercontent\.com$|blogspot\.com$/i.test(x.hostname); } catch (e) { return true; } }
/** Bigger versions of a picture's address that the site is known to serve (best guess first); the address itself last. */
function upgrades(u) {
  const out = []; let x; try { x = new URL(u); } catch (e) { return [u]; }
  const h = x.hostname, p = x.pathname, add = (v) => { if (v && v !== u && !out.includes(v)) out.push(v); };
  const set = (fn) => { try { const y = new URL(u); fn(y); add(y.href); } catch (e) {} };
  if (/pbs\.twimg\.com$/.test(h) && /^\/media\//.test(p)) { set((y) => { const m = /^(\/media\/[^.:?]+)(?:\.(\w+))?(?::\w+)?$/.exec(y.pathname); if (m) { y.pathname = m[1]; y.searchParams.set("format", (m[2] || y.searchParams.get("format") || "jpg").replace("jpeg", "jpg")); } y.searchParams.set("name", "orig"); }); set((y) => { y.searchParams.set("name", "4096x4096"); }); }
  if (/^(external-)?preview\.redd\.it$/.test(h) && h === "preview.redd.it") add("https://i.redd.it" + p);
  if (/^i\.imgur\.com$/.test(h)) { const m = /^\/([A-Za-z0-9]{7})[sbtmlh]\.(\w+)$/.exec(p); if (m) add("https://i.imgur.com/" + m[1] + "." + m[2]); }
  if (/pinimg\.com$/.test(h)) { const m = /^\/(?:\d+x(?:\d+)?(?:_RS)?|\d+x)\/(.+)$/.exec(p); if (m) add("https://i.pinimg.com/originals/" + m[1]); }
  if (/discordapp\.(net|com)$/.test(h)) set((y) => { for (const k of ["width", "height", "format", "quality"]) y.searchParams.delete(k); });
  if (/wikimedia\.org$/.test(h)) { const m = /^(\/wikipedia\/[^/]+)\/thumb\/(.+?)\/[^/]+$/.exec(p); if (m) add("https://upload.wikimedia.org" + m[1] + "/" + m[2]); }
  if (/tumblr\.com$/.test(h)) { const m = /^(.*_)(\d{2,4})(\.\w+)$/.exec(p); if (m && +m[2] < 1280) add(x.origin + m[1] + "1280" + m[3]); }
  if (/googleusercontent\.com$|ggpht\.com$/.test(h)) { const m = /^(.*?)=[swh]\d[^/]*$/.exec(p); if (m) add(x.origin + m[1] + "=s0"); }
  if (/blogspot\.com$|googleusercontent\.com$/.test(h)) { const m = /^(.*\/)(?:s\d+(?:-[a-z0-9-]+)?|w\d+-h\d+(?:-[a-z0-9-]+)?)(\/[^/]+)$/.exec(p); if (m) add(x.origin + m[1] + "s0" + m[2]); }
  if (/staticflickr\.com$/.test(h)) { const m = /^(.*_[0-9a-f]+)(?:_[a-z0-9]{1,2})?(\.\w+)$/.exec(p); if (m) add(x.origin + m[1] + "_b" + m[2]); }
  if (/ytimg\.com$/.test(h)) { const m = /^(\/vi(?:_webp)?\/[^/]+\/)[a-z0-9]+(\.\w+)$/.exec(p); if (m) add(x.origin + m[1] + "maxresdefault" + m[2]); }
  if (/artstation\.com$/.test(h)) { const m = /^(.*\/)(?:small|smaller_square|medium|large)(\/[^/]+)$/.exec(p); if (m) { add(x.origin + m[1] + "4k" + m[2] + x.search); add(x.origin + m[1] + "large" + m[2] + x.search); } }
  if (/9cache\.com$/.test(h)) { const m = /^(\/photo\/[A-Za-z0-9]+)_(?:460s|460swp|700b)(?:v\d)?\.\w+$/.exec(p); if (m) add(x.origin + m[1] + "_700b.jpg"); }
  if (/cloudinary\.com$/.test(h) || /\/image\/upload\//.test(p)) { const m = /^(.*\/upload\/)(?:[a-z]{1,3}_[^/]+\/)+(.*)$/.exec(p); if (m) add(x.origin + m[1] + m[2]); }
  { const m = /^(.*)-\d{2,4}x\d{2,4}(\.(?:jpe?g|png|webp|gif))$/i.exec(p); if (m) add(x.origin + m[1] + m[2]); }                    // WordPress sizes
  { const m = /^(.*)-scaled(\.(?:jpe?g|png|webp))$/i.exec(p); if (m) add(x.origin + m[1] + m[2]); }
  { const m = /^(.*)_(?:\d{2,4}x\d{0,4}|small|medium|large|grande|compact|thumb|pico|icon)(\.(?:jpe?g|png|webp|gif))$/i.exec(p); if (m && /shopify/.test(h + p)) add(x.origin + m[1] + m[2] + x.search); }
  if (x.search) set((y) => { let n = 0; for (const k of [...y.searchParams.keys()]) if (/^(w|h|width|height|size|resize|fit|crop|quality|q|dpr|auto|scale|maxwidth|maxheight|max-w|max-h|tr|imwidth|sw|sh|impolicy|downsize|thumb|thumbnail|strip)$/i.test(k)) { y.searchParams.delete(k); n++; } if (!n) y.href = u; });
  return out.slice(0, 3).concat([u]);
}
/** Pictures named on a web page, the likeliest full-size ones first. */
function pageImages(html, base, per) {
  const found = new Map(), put = (u, score) => { try { u = new URL(String(u).replace(/&amp;/g, "&").trim(), base).href; } catch (e) { return; } if (!/^https?:/.test(u) || u.length > 1500 || JUNK.test(u) || skipped(u)) return; found.set(u, Math.max(found.get(u) || 0, score)); };
  let m;
  const meta = /<meta[^>]+(?:property|name)=["'](?:og:image(?::secure_url|:url)?|twitter:image(?::src)?)["'][^>]*>/gi;
  while ((m = meta.exec(html))) { const c = /content=["']([^"']+)["']/i.exec(m[0]); if (c) put(c[1], 9); }
  const meta2 = /<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["'](?:og:image(?::secure_url|:url)?|twitter:image(?::src)?)["']/gi;
  while ((m = meta2.exec(html))) put(m[1], 9);
  const link = /<link[^>]+rel=["']image_src["'][^>]*href=["']([^"']+)["']/gi; while ((m = link.exec(html))) put(m[1], 8);
  const json = /"(?:contentUrl|image|url|src|original|full|large|hd_url|file_url|large_file_url|source)"\s*:\s*"(https?:[^"]+?\.(?:jpe?g|png|webp|gif|avif)[^"]*)"/gi; while ((m = json.exec(html))) put(m[1].replace(/\\\//g, "/").replace(/\\u002[fF]/g, "/").replace(/\\u0026/g, "&"), 7);
  const a = /<a[^>]+href=["']([^"']+\.(?:jpe?g|png|webp|gif|avif|bmp)(?:\?[^"']*)?)["']/gi; while ((m = a.exec(html))) put(m[1], 7);
  const img = /<(?:img|source)[^>]+>/gi;
  while ((m = img.exec(html))) {
    const t = m[0], w = +((/\bwidth=["']?(\d+)/i.exec(t) || [])[1] || 0);
    for (const at of ["data-full", "data-original", "data-orig-file", "data-large-file", "data-zoom-src", "data-src", "data-lazy-src", "src"]) { const v = new RegExp("\\b" + at + "=[\"']([^\"']+)[\"']", "i").exec(t); if (v && !/^data:/.test(v[1])) put(v[1], at === "src" ? (w && w < 120 ? 1 : 4) : 6); }
    const ss = /\bsrcset=["']([^"']+)["']/i.exec(t) || /\bdata-srcset=["']([^"']+)["']/i.exec(t);
    if (ss) { let top = null, tw = -1; for (const part of ss[1].split(",")) { const [u, d] = part.trim().split(/\s+/); const n = parseFloat(d) || 0; if (u && n >= tw) { tw = n; top = u; } } if (top) put(top, 6); }
  }
  const loose = /https?:\\?\/\\?\/[^\s"'<>\\)]+?\.(?:jpe?g|png|webp)(?:\?[^\s"'<>\\)]*)?/gi; let n = 0;
  while ((m = loose.exec(html)) && n++ < 400) put(m[0].replace(/\\\//g, "/"), 3);
  const list = [...found].map(([url, score]) => ({ url, score: score + (/orig|full|large|max|raw|source|[^a-z]hd[^a-z]|4k|2048|1920|3840/i.test(url) ? 1.5 : 0) - (/thumb|small|tiny|preview|[^a-z]\d{2,3}x\d{2,3}[^0-9]|[_-]s\.|[_-]t\./i.test(url) ? 2 : 0) }));
  list.sort((x, y) => y.score - x.score);
  return list.slice(0, per);
}

/* ---------------------------------------------------------------- the search */
let IN = null;                                  // the picture being looked up
let RUN = null;                                 // the search in progress (or the last one)
const fmtPx = (w, h) => w + " × " + h;
const fmtMP = (w, h) => { const mp = (w * h) / 1e6; return (mp >= 10 ? mp.toFixed(0) : mp >= 1 ? mp.toFixed(1) : mp.toFixed(2)) + " MP"; };

async function setInput(blob, info) {
  info = info || {};
  let im; try { im = await decode(blob); } catch (e) { throw new Error("That file isn't a picture this app can open."); }
  const { w, h } = dimsOf(im);
  if (w < 24 || h < 24) throw new Error("That picture is too small to look up.");
  const m = mini(im); m.hash = hashOf(m); m.flip = hashOf(m, 0, 0, m.w, m.h, true);
  const send = shrink(im, 1400).toDataURL("image/jpeg", 0.9);
  let b64m = "", b64c = "";       // for "Search deeper": a mirrored copy, and the middle 70 %
  try { const c0 = shrink(im, 1400), cm = document.createElement("canvas"); cm.width = c0.width; cm.height = c0.height; const xm = cm.getContext("2d"); xm.translate(cm.width, 0); xm.scale(-1, 1); xm.drawImage(c0, 0, 0); b64m = cm.toDataURL("image/jpeg", 0.9).split(",")[1];
    const cc = document.createElement("canvas"), cw = Math.round(c0.width * 0.7), ch = Math.round(c0.height * 0.7); cc.width = cw; cc.height = ch; cc.getContext("2d").drawImage(c0, Math.round((c0.width - cw) / 2), Math.round((c0.height - ch) / 2), cw, ch, 0, 0, cw, ch); b64c = cc.toDataURL("image/jpeg", 0.9).split(",")[1]; } catch (e) {}
  stopSearch();
  IN = { blob, w, h, mini: m, thumb: thumbUrl(im, 420), small: thumbUrl(im, 110), b64: send.split(",")[1], b64m, b64c, url: info.url || "", page: info.page || "", name: info.name || "", bytes: blob.size, type: blob.type || "" };
  if (im.close) im.close();
  RUN = null; drawInput(); drawResults();

  if (OPT.auto) startSearch();
}
async function setInputFromLink(text) {
  const u = (String(text).match(/https?:\/\/[^\s<>"']+/) || [])[0];
  if (!u) throw new Error("That doesn't look like a link.");
  toast("Opening the link…", false, 20000);
  let best = null;
  for (const v of upgrades(u)) {                 // a known bigger version of that address first
    const r = await grab(v, { max: 60e6 });
    if (r.ok && /^image\//.test(r.type || "") || (r.ok && looksImage(v) && !/html/.test(r.type || ""))) { best = { r, url: r.url || v }; break; }
    if (r.ok && /html/.test(r.type || "") && v === u) {
      const html = new TextDecoder().decode(r.bytes.subarray(0, 3e6)), list = pageImages(html, r.url || u, 6);
      for (const c of list) { const g = await grab(c.url, { max: 60e6, referer: r.url || u }); if (g.ok && /^image\//.test(g.type || "")) { try { const im = await decode(new Blob([g.bytes], { type: g.type })); const d = dimsOf(im); if (im.close) im.close(); if (d.w >= 200 && d.h >= 200) { best = { r: g, url: g.url || c.url, page: r.url || u }; break; } } catch (e) {} } }
    }
  }
  $("toast").hidden = true;
  if (!best) throw new Error("No picture could be read from that link. Save the picture and drop it here instead.");
  await setInput(new Blob([best.r.bytes], { type: best.r.type || "image/jpeg" }), { url: best.url, page: best.page || "", name: best.url.split("/").pop().split("?")[0] });
}

async function aiGuess() {}          // Claude's guess isn't in the public copy
function stopSearch() { if (RUN && RUN.on) { RUN.on = false; RUN.stopped = true; drawStatus(); } }
function startSearch() {
  if (!IN) return;
  if (!ENGINES.some((e) => OPT.eng[e.id])) { toast("Switch on at least one search engine first: Settings → Where to look.", true, 7000); return; }
  if (!NATIVE.kind) { toast("Searching works in the Windows and Linux apps.", true, 6000); }
  stopSearch();
  const lim = DEPTH[OPT.depth] || DEPTH.normal;
  const run = RUN = { on: true, id: Date.now(), lim, imgs: [], pages: [], seen: new Set(), seenPage: new Set(), res: [], keys: new Set(), doneImgs: 0, donePages: 0, active: 0, engines: {}, enginesLeft: 0, t0: Date.now() };
  if (DESK) window.native.engineClose();
  if (IN.url) for (const v of upgrades(IN.url)) queueImage(run, v, 20, "the link you gave", IN.page);
  for (const e of ENGINES) if (OPT.eng[e.id]) runEngine(run, e);
  aiGuess(run);
  if (!run.enginesLeft && !run.imgs.length) { run.on = false; toast("Every search engine is switched off in Settings.", true, 6000); }
  drawInput(); drawResults(); pump(run);

}
function queueImage(run, url, pri, from, page) {
  if (run.seen.has(url) || run.seen.size > 6000) return; run.seen.add(url);
  run.imgs.push({ url, pri, from, page: page || "" });
}
function feed(run, urls, from) {
  let ni = 0, np = 0;
  for (const u of urls) {
    if (skipped(u) || JUNK.test(u)) continue;
    if (looksImage(u)) { const ups = upgrades(u); ups.forEach((v, i) => queueImage(run, v, (v === u ? 5 : 8 - i) + (/orig|full|large|max|raw|4k/i.test(v) ? 1 : 0) - (/thumb|small|preview|[^a-z]\d{2,3}x\d{2,3}[^0-9]/i.test(v) ? 3 : 0), from, "")); ni++; }
    else if (OPT.pages) { let key; try { const x = new URL(u); if (x.pathname === "/" && !x.search) continue; key = x.origin + x.pathname + x.search; } catch (e) { continue; } if (!run.seenPage.has(key) && run.seenPage.size < 3000) { run.seenPage.add(key); run.pages.push({ url: u, from }); np++; } }
  }
  return [ni, np];
}
/* "Search deeper" (Settings): the same engines are also handed a mirrored copy of your picture, and its middle part
   (for when yours has a border or text around it). One more search per engine and per version, so it is off by default. */
function variantsOf() { const v = []; if (OPT.mirror && IN && IN.b64m) v.push({ name: "mirrored", b64: IN.b64m }); if (OPT.crop && IN && IN.b64c) v.push({ name: "its middle part", b64: IN.b64c }); return v; }
async function runVariant(run, e, v) {
  const st = run.engines[e.id], p = e.post(); if (st.base == null) st.base = st.note || ""; st.note = st.base + (st.base ? " · " : "") + "now " + v.name + "…"; drawEngines();
  const r = await engineSearch(e.id, { post: { action: p.action, fields: p.fields || {}, fileField: p.fileField || "", name: "picture.jpg", mime: "image/jpeg", b64: v.b64 }, wait: 20000 });
  if (RUN !== run) return;
  const [ni, np] = r && r.ok && !r.blocked ? feed(run, r.urls || [], e.name + " (" + v.name + ")") : [0, 0];
  st.base = st.base + (st.base ? " · " : "") + v.name + ": " + (r && r.blocked ? "robot check" : ni + np ? ni + " pictures, " + np + " pages" : "nothing more"); st.note = st.base;
  if (ni + np && st.state === "bad") st.state = "ok";
 drawEngines();
}
async function runEngine(run, e, forcePost, variant) {
  const st = run.engines[e.id] = { state: "run", note: "" }; run.enginesLeft++; drawEngines();
  try {
    let r, usedUrl = false;
    if (IN.url && !forcePost) { usedUrl = true; r = await engineSearch(e.id, { url: e.byUrl(IN.url), wait: 18000 }); }
    if (!usedUrl || (r && r.ok && !r.blocked && (r.urls || []).length < 30 && run.on && RUN === run)) {       // the engine couldn't read the link (or there is none): hand it the picture itself
      const p = e.post(); r = await engineSearch(e.id, { post: { action: p.action, fields: p.fields || {}, fileField: p.fileField || "", name: "picture.jpg", mime: "image/jpeg", b64: IN.b64 }, wait: 20000 });
    }
    if (RUN !== run) return;
    if (!r || !r.ok) { st.state = "bad"; st.note = r && r.error === "no-page" ? "didn't answer" : r && r.error ? "couldn't be reached (" + String(r.error).slice(0, 60) + ")" : "didn't answer"; }
    else {
      const [ni, np] = feed(run, r.urls || [], e.name);
      const refused = r.status >= 400 && !(ni + np);
      st.state = r.blocked ? "ask" : ni + np ? "ok" : "bad";
      st.note = r.blocked ? "asks for a robot check (press Open to answer it)" : refused ? "refused the search (error " + r.status + ")" : ni + np ? (ni + " pictures, " + np + " pages") : "nothing found";

    }
  } catch (x) { st.state = "bad"; st.note = plain(x).slice(0, 80); }
  finally { if (RUN === run && run.on && !variant && run.engines[e.id] && run.engines[e.id].state !== "ask") { for (const v of variantsOf()) { try { await runVariant(run, e, v); } catch (x) {} if (RUN !== run || !run.on) break; } }
    if (RUN === run) { run.enginesLeft--; drawEngines(); if (!run.on && !run.stopped && (run.imgs.length || run.pages.length)) { run.on = true; } pump(run); } }
}
function pump(run) {
  if (RUN !== run || !run.on) return;
  const workers = PHONE ? 4 : 7;
  while (run.active < workers) {
    let job = null;
    if (run.imgs.length && run.doneImgs + run.active < run.lim.imgs + 40) { let bi = 0; for (let i = 1; i < run.imgs.length; i++) if (run.imgs[i].pri > run.imgs[bi].pri) bi = i; job = { img: run.imgs.splice(bi, 1)[0] }; }
    else if (OPT.pages && run.pages.length && run.donePages < run.lim.pages && run.doneImgs < run.lim.imgs) job = { page: run.pages.shift() };
    if (!job) break;
    run.active++;
    (job.img ? checkImage(run, job.img) : readPage(run, job.page)).catch(() => {}).then(() => { run.active--; drawStatus(); pump(run); });
  }
  if (!run.active && !run.enginesLeft) finish(run);
  drawStatus();
}
async function checkImage(run, c) {
  if (run.doneImgs >= run.lim.imgs && c.pri < 15) return;
  run.doneImgs++;
  const r = await grab(c.url, { max: 45e6, referer: c.page || "" });
  if (RUN !== run || !run.on || !r.ok || /html|json|text\//.test(r.type || "")) return;
  let im; const blob = new Blob([r.bytes], { type: /^image\//.test(r.type || "") ? r.type : "image/jpeg" });
  try { im = await decode(blob); } catch (e) { return; }
  try {
    const { w, h } = dimsOf(im);
    if (w < 64 || h < 64) return;
    if (!OPT.small && w * h < IN.w * IN.h * 0.9 && !(OPT.loose && (w > IN.w * 1.05 || h > IN.h * 1.05))) return;
    const m = mini(im), rel = relate(IN.mini, m);
    if (!rel) return;
    const key = w + "x" + h + ":" + r.bytes.length; if (run.keys.has(key)) return; run.keys.add(key);
    const k = Math.sqrt((w * h) / (IN.w * IN.h));
    const o = { url: r.url || c.url, w, h, bytes: r.bytes.length, type: (r.type || "").replace("image/", "").replace("jpeg", "jpg") || (/\.(\w{3,4})(?:$|\?)/.exec(c.url) || [])[1] || "", kind: rel.kind, d: rel.d, part: rel.part || 0, from: c.from, page: c.page, host: hostOf(r.url || c.url), ratio: k, thumb: thumbUrl(im, 420) };
    if ((rel.kind === "same" || rel.kind === "mirror") && k >= 1.25) { const q = enlarged(im); if (q) { o.e1 = q.e1; o.fall = q.fall; o.soft = q.soft; } }
    run.res.push(o); drawResults();
  } finally { if (im.close) im.close(); }
}
async function readPage(run, p) {
  run.donePages++;
  const r = await grab(p.url, { max: 3e6, cut: true, accept: "text/html,application/xhtml+xml,*/*;q=0.8", timeout: 15000 });
  if (RUN !== run || !run.on || !r.ok) return;
  if (/^image\//.test(r.type || "")) { queueImage(run, r.url || p.url, 6, p.from, ""); return; }
  const html = new TextDecoder().decode(r.bytes);
  for (const c of pageImages(html, r.url || p.url, run.lim.per)) for (const [i, v] of upgrades(c.url).entries()) queueImage(run, v, Math.min(7, c.score * 0.6) + (v === c.url ? 0 : 1 - i * 0.2), p.from, r.url || p.url);
}
function finish(run) {
  if (!run.on) return; run.on = false; run.took = Date.now() - run.t0;
  drawInput(); drawResults(); drawStatus();
  const best = bestOf(run);

  if (!OPT.hist) return;                                    // History is off: nothing is kept
  const h = store.get("hist", []); h.unshift({ at: Date.now(), thumb: IN.small, w: IN.w, h: IN.h, n: run.res.length, best: best ? { url: best.url, w: best.w, h: best.h, host: best.host, page: best.page || "" } : null }); store.set("hist", h.slice(0, 25)); drawHistory();
  if (OPT.save && best && best.w * best.h > IN.w * IN.h * 1.02) saveResult(best, true);
}
const KIND_RANK = { same: 0, mirror: 0, wider: 1, edited: 2, part: 3 };
function sorted(run) {
  const list = run.res.slice();
  if (OPT.sort === "match") list.sort((a, b) => KIND_RANK[a.kind] - KIND_RANK[b.kind] || a.d - b.d || b.w * b.h - a.w * a.h);
  else if (OPT.sort === "site") list.sort((a, b) => String(a.host).localeCompare(String(b.host)) || b.w * b.h - a.w * a.h);
  else list.sort((a, b) => (KIND_RANK[a.kind] > 0) - (KIND_RANK[b.kind] > 0) || b.w * b.h - a.w * a.h || b.bytes - a.bytes);
  return list;
}
/** The pick: the biggest copy of the same picture that isn't just an enlarged small one. */
function bestOf(run) {
  const same = run.res.filter((r) => KIND_RANK[r.kind] === 0).sort((a, b) => b.w * b.h - a.w * a.h || b.bytes - a.bytes);
  if (!same.length) return null;
  const real = same.find((r) => !r.soft);          // the biggest one may be a small copy blown up: a real one close to its size wins
  return same[0].soft && real && real.w >= same[0].w * 0.6 ? real : same[0];
}

/* ---------------------------------------------------------------- saving */
function fileName(r) { const ext = (r.type || "jpg").replace(/[^a-z0-9]/gi, "").slice(0, 5) || "jpg"; return "finder-" + r.w + "x" + r.h + "-" + (r.host || "web").replace(/[^a-z0-9.-]/gi, "").slice(0, 40) + "." + ext; }
async function saveResult(r, quiet) {
  if (!quiet) toast("Saving…", false, 30000);
  let res = null;
  try { res = await NATIVE.save(r.url, fileName(r), "image/" + (r.type === "jpg" ? "jpeg" : r.type || "jpeg")); } catch (e) { res = null; }
  if (!res || !res.ok) {                         // some sites only hand the file to the same kind of request that found it
    const g = await grab(r.url, { max: 80e6, referer: r.page || "" });
    if (g.ok) {
      const blob = new Blob([g.bytes], { type: g.type || "image/jpeg" });
      const dataUrl = await new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(blob); });
      if (DESK) res = await window.native.saveData(dataUrl, fileName(r));
      else if (PHONE) res = await callAndroid("saveData", [dataUrl.split(",")[1], fileName(r), blob.type], 60000);
      else { const a = el("a"); a.href = dataUrl; a.download = fileName(r); a.click(); res = { ok: true, browser: true }; }
    }
  }
  if (!res || !res.ok) { toast("Couldn't save it: " + ((res && res.error) || "the site refused the download") + ". Use Open and save it from there.", true, 7000); return; }
  r.saved = res; toast("Saved" + (res.name ? ": " + res.name : res.path ? ": " + res.path.split(/[\\/]/).pop() : "") + (DESK ? (res.path ? " (" + res.path.replace(/[\\/][^\\/]*$/, "") + ")" : "") : PHONE ? " (Download/aGoldenFinder)" : ""), false, 5000);
  drawResults();
}

/* ---------------------------------------------------------------- drawing */
function drawInput() {
  $("srcCard").hidden = !IN; $("drop").hidden = !!IN;
  if (!IN) return;
  $("srcImg").src = IN.thumb; $("srcSize").textContent = fmtPx(IN.w, IN.h);
  $("srcMeta").textContent = fmtMP(IN.w, IN.h) + " · " + fmtSize(IN.bytes) + (IN.url ? " · " + hostOf(IN.url) : IN.name ? " · " + IN.name.slice(0, 40) : "");
  const ai = RUN && RUN.ai; $("srcAi").hidden = !ai;
  if (ai) $("srcAi").textContent = ai.state === "run" ? "✨ Claude is looking at it…" : ai.state === "ok" ? "✨ " + ai.what + (ai.source ? " · from " + ai.source : "") : "✨ Claude couldn't help this time: " + (ai.note || "");
  const on = !!(RUN && RUN.on);
  $("bGo").hidden = on; $("bStop").hidden = !on; $("bGo").textContent = RUN ? "Search again" : "Find the biggest";
  drawEngines(); drawStatus();
}
function drawEngines() {
  const box = $("engs"); box.textContent = "";
  if (!RUN) return;
  for (const e of ENGINES) {
    const st = RUN.engines[e.id]; if (!st) continue;
    const d = el("div", "eng " + st.state); d.appendChild(el("b", null, e.name)); if (st.note) d.appendChild(el("span", null, st.note));
    if (st.state !== "run" && NATIVE.kind) {
      const o = el("button", "ghost", st.state === "ask" ? "Open to answer" : "Open"); o.type = "button"; o.title = "Shows this engine's own results page"; o.onclick = () => engineShow(e.id); d.appendChild(o);
      if (st.state === "ask" || st.state === "bad") { const r = el("button", "ghost", "Retry"); r.type = "button"; r.onclick = () => { if (RUN) { RUN.stopped = false; RUN.on = true; runEngine(RUN, e, st.state === "bad"); drawInput(); } }; d.appendChild(r); }
    }
    box.appendChild(d);
  }
  // the engines that are switched off: one tap runs one of them for this search only (Settings switches them on for good)
  const off = ENGINES.filter((e) => !RUN.engines[e.id]);
  if (off.length && NATIVE.kind && IN) { const d = el("div", "eng add"); d.appendChild(el("span", null, "Also try"));
    for (const e of off) { const b = el("button", "ghost", "+ " + e.name); b.type = "button"; b.title = e.hint; b.onclick = () => { if (!RUN) return; RUN.stopped = false; RUN.on = true; runEngine(RUN, e); drawInput(); }; d.appendChild(b); }
    box.appendChild(d); }
}
function drawStatus() {
  const run = RUN, s = $("status"), bar = $("prog");
  if (!run) { s.textContent = ""; bar.hidden = true; return; }
  const n = run.res.length;
  if (run.on) {
    bar.hidden = false; const pct = Math.min(97, Math.round((run.doneImgs / Math.max(1, Math.min(run.lim.imgs, run.doneImgs + run.imgs.length))) * 100)); bar.firstChild.style.width = (run.enginesLeft && !run.doneImgs ? 4 : Math.max(4, pct)) + "%";
    s.textContent = (run.enginesLeft ? "Asking the search engines… " : "") + (run.doneImgs ? run.doneImgs + " pictures checked" + (run.donePages ? ", " + run.donePages + " pages opened" : "") + " · " : "") + n + " cop" + (n === 1 ? "y" : "ies") + " found";
  } else {
    bar.hidden = true;
    s.textContent = (run.stopped ? "Stopped. " : "Done. ") + run.doneImgs + " pictures checked" + (run.donePages ? ", " + run.donePages + " pages opened" : "") + " · " + n + " cop" + (n === 1 ? "y" : "ies") + " found.";
  }
  $("bGo").hidden = run.on; $("bStop").hidden = !run.on;
}
/* What the list shows of what was found (the chips above it). Nothing is thrown away: a filter only hides.
   Kind, size and type last until the app closes; hidden sites are kept (and listed in Settings → Hidden sites). */
const FILT = { kind: "all", size: "any", type: "any" };
const F_KIND = [["all", "All"], ["same", "Same picture"], ["wider", "Wider (uncropped)"], ["edited", "Edited copies"]];
const F_SIZE = [["any", "Any size"], ["bigger", "Bigger than mine"], ["x2", "2× or more"], ["x4", "4× or more"]];
function passes(r) {
  if (OPT.hide.indexOf(r.host) >= 0) return false;
  if (FILT.kind === "same" && KIND_RANK[r.kind] !== 0) return false;
  if (FILT.kind === "wider" && r.kind !== "wider") return false;
  if (FILT.kind === "edited" && r.kind !== "edited" && r.kind !== "part") return false;
  const px = IN ? (r.w * r.h) / (IN.w * IN.h) : 1;
  if (FILT.size === "bigger" && px <= 1.02) return false;
  if (FILT.size === "x2" && !(r.w >= IN.w * 1.95 || r.h >= IN.h * 1.95)) return false;
  if (FILT.size === "x4" && !(r.w >= IN.w * 3.9 || r.h >= IN.h * 3.9)) return false;
  if (FILT.type !== "any" && String(r.type || "").toLowerCase().replace("jpeg", "jpg") !== FILT.type) return false;
  return true;
}
function drawFilters(all) {
  const box = $("resFilt"); box.textContent = ""; box.hidden = !all.length; if (!all.length) return;
  const group = (label, opts, key) => { const g = el("div", "fg"); g.appendChild(el("span", "fl", label)); const c = el("div", "chips");
    for (const [v, t] of opts) { const b = el("button", FILT[key] === v ? "on" : "", t); b.type = "button"; b.onclick = () => { FILT[key] = v; drawResultsNow(); }; c.appendChild(b); } g.appendChild(c); box.appendChild(g); };
  group("Show", F_KIND, "kind"); group("Size", F_SIZE, "size");
  const types = [...new Set(all.map((r) => String(r.type || "").toLowerCase().replace("jpeg", "jpg")).filter(Boolean))].sort();
  if (types.indexOf(FILT.type) < 0) FILT.type = "any";
  if (types.length > 1) group("Type", [["any", "Any"]].concat(types.map((t) => [t, t.toUpperCase()])), "type");
  const g = el("div", "fg"); g.appendChild(el("span", "fl", "Sort")); const c = el("div", "chips");
  for (const [v, t] of [["size", "Biggest first"], ["match", "Closest match"], ["site", "By site"]]) { const b = el("button", OPT.sort === v ? "on" : "", t); b.type = "button"; b.onclick = () => { OPT.sort = v; saveOpt(); drawResultsNow(); }; c.appendChild(b); }
  g.appendChild(c); box.appendChild(g);
  const nHid = all.filter((r) => OPT.hide.indexOf(r.host) >= 0).length;
  if (nHid || FILT.kind !== "all" || FILT.size !== "any" || FILT.type !== "any") { const g2 = el("div", "fg"), c2 = el("div", "chips");
    if (FILT.kind !== "all" || FILT.size !== "any" || FILT.type !== "any") { const b = el("button", "", "Clear the filters"); b.type = "button"; b.onclick = () => { FILT.kind = "all"; FILT.size = "any"; FILT.type = "any"; drawResultsNow(); }; c2.appendChild(b); }
    if (nHid) { const b = el("button", "", nHid + " from hidden sites · show them"); b.type = "button"; b.title = OPT.hide.join(", "); b.onclick = () => { OPT.hide = []; saveOpt(); drawHidden(); drawResultsNow(); }; c2.appendChild(b); }
    g2.appendChild(c2); box.appendChild(g2); }
}
function drawHidden() { const box = $("hideList"); if (!box) return; box.textContent = ""; $("hideNone").hidden = !!OPT.hide.length;
  for (const h of OPT.hide.slice().sort()) { const b = el("button", "", h + "  ✕"); b.type = "button"; b.title = "Show " + h + " again"; b.onclick = () => { OPT.hide = OPT.hide.filter((x) => x !== h); saveOpt(); drawHidden(); if (RUN) drawResultsNow(); }; box.appendChild(b); } }
const KIND_TEXT = { same: ["Same picture", "ok"], mirror: ["Same, mirrored", "ok"], wider: ["Wider: yours is cut from this", "g"], edited: ["Edited copy", ""], part: ["A part of yours", ""] };
let drawTimer = 0;
function drawResults() { clearTimeout(drawTimer); drawTimer = setTimeout(drawResultsNow, 120); }
function drawResultsNow() {
  const run = RUN, box = $("res"), bestBox = $("best"); box.textContent = "";
  $("resHead").hidden = !run || !run.res.length; $("resMsg").hidden = true; bestBox.hidden = true;
  if (!run) return;
  const all = sorted(run), list = all.filter(passes), best = bestOf(run), inPx = IN.w * IN.h;
  drawFilters(all);
  $("resTitle").textContent = all.length + " cop" + (all.length === 1 ? "y" : "ies") + " found" + (list.length !== all.length ? " · " + list.length + " shown" : "");
  if (best) {
    bestBox.hidden = false; bestBox.textContent = "";
    const bigger = best.w * best.h > inPx * 1.02, row = el("div", "bestrow"), im = el("img"); im.src = best.thumb; im.alt = ""; im.onclick = () => look(best);
    const inf = el("div", "inf");
    inf.appendChild(el("div", "kv", bigger ? (run.on ? "Biggest so far" : "Biggest copy found") : "No bigger copy " + (run.on ? "yet" : "was found") + ". The biggest match:"));
    inf.appendChild(el("div", "size", fmtPx(best.w, best.h)));
    inf.appendChild(el("div", "kv", fmtMP(best.w, best.h) + " · " + fmtSize(best.bytes) + " · " + (best.type || "").toUpperCase() + " · " + best.host + (bigger ? " · " + (best.ratio >= 1.95 ? best.ratio.toFixed(1) + "× wider and taller" : Math.round(((best.w * best.h) / inPx - 1) * 100) + "% more pixels") + " than yours" : "")));
    if (best.soft) inf.appendChild(el("div", "kv", "This copy looks enlarged from a smaller one (little fine detail), so it may not be sharper than yours."));
    else if (list.some((r) => r.soft && r.w * r.h > best.w * best.h)) inf.appendChild(el("div", "kv", "A bigger file was found too, but it looks blown up from a small copy, so this one is the pick. It is in the list below."));
    const acts = el("div", "row"); acts.style.marginTop = "10px";
    const sv = el("button", "", best.saved ? "Saved ✓" : "Save it"); sv.type = "button"; sv.onclick = () => saveResult(best); acts.appendChild(sv);
    if (best.saved && DESK) { const sh = el("button", "ghost", "Show in folder"); sh.type = "button"; sh.onclick = () => NATIVE.show(best.saved); acts.appendChild(sh); }
    if (best.saved && PHONE && best.saved.uri) { const sh = el("button", "ghost", "Share"); sh.type = "button"; sh.onclick = () => NATIVE.share(best.saved, "image/*"); acts.appendChild(sh); }
    const op = el("button", "ghost", best.page ? "Open its page" : "Open"); op.type = "button"; op.onclick = () => openUrl(best.page || best.url); acts.appendChild(op);
    const cp = el("button", "ghost", "Copy link"); cp.type = "button"; cp.onclick = () => copyText(best.url).then(() => toast("Link copied.")); acts.appendChild(cp);
    if (bigger) { const dg = el("button", "ghost", "Search again from this one"); dg.type = "button"; dg.title = "Looks this bigger copy up instead of yours: the search engines often know more copies of a bigger, cleaner picture"; dg.onclick = guard(() => setInputFromLink(best.url)); acts.appendChild(dg); }
    inf.appendChild(acts); row.appendChild(im); row.appendChild(inf); bestBox.appendChild(row);
  }
  for (const r of list) {
    const c = el("div", "r" + (r === best ? " top" : "")), pv = el("div", "pv"), im = el("img"); im.src = r.thumb; im.alt = ""; im.loading = "lazy"; pv.appendChild(im); pv.onclick = () => look(r); c.appendChild(pv);
    const b = el("div", "b"), sz = el("div", "sz", fmtPx(r.w, r.h)); sz.appendChild(el("small", null, fmtMP(r.w, r.h) + " · " + fmtSize(r.bytes) + (r.type ? " · " + r.type.toUpperCase() : ""))); b.appendChild(sz);
    b.appendChild(el("div", "ho", r.host + (r.from ? " · via " + r.from : ""))); b.lastChild.title = r.url;
    const tags = el("div", "tags"), px = (r.w * r.h) / inPx;
    if (px > 1.02) tags.appendChild(el("span", "tag g", r.ratio >= 1.95 ? "×" + r.ratio.toFixed(1) + " bigger" : "+" + Math.round((px - 1) * 100) + "% pixels")); else if (px < 0.98) tags.appendChild(el("span", "tag", "smaller")); else tags.appendChild(el("span", "tag", "same size"));
    const kt = KIND_TEXT[r.kind]; tags.appendChild(el("span", "tag " + kt[1], kt[0]));
    if (r.soft) { const t = el("span", "tag w", "Enlarged?"); t.title = "No more detail than a smaller copy would have: it may have been blown up."; tags.appendChild(t); }
    b.appendChild(tags);
    const acts = el("div", "acts");
    const sv = el("button", r === best ? "" : "ghost", r.saved ? "Saved ✓" : "Save"); sv.type = "button"; sv.onclick = () => saveResult(r); acts.appendChild(sv);
    const op = el("button", "ghost", r.page ? "Page" : "Open"); op.type = "button"; op.title = r.page || r.url; op.onclick = () => openUrl(r.page || r.url); acts.appendChild(op);
    const cp = el("button", "ghost", "Link"); cp.type = "button"; cp.title = "Copy the picture's link"; cp.onclick = () => copyText(r.url).then(() => toast("Link copied.")); acts.appendChild(cp);
    const more = el("div", "acts2");
    const dg = el("button", "link", "Search from this"); dg.type = "button"; dg.title = "Looks this copy up instead of your picture"; dg.onclick = guard(() => setInputFromLink(r.url)); more.appendChild(dg);
    const hs = el("button", "link", "Hide " + r.host); hs.type = "button"; hs.title = "Hides every copy from " + r.host + " (now and in later searches). Settings → Hidden sites brings it back."; hs.onclick = () => { if (OPT.hide.indexOf(r.host) < 0) { OPT.hide.push(r.host); OPT.hide = OPT.hide.slice(-300); saveOpt(); drawHidden(); } drawResultsNow(); toast(r.host + " is hidden. Settings → Hidden sites brings it back."); }; more.appendChild(hs);
    b.appendChild(more);
    b.appendChild(acts); c.appendChild(b); box.appendChild(c);
  }
  if (!list.length && all.length) { $("resMsg").hidden = false; $("resMsg").textContent = "Every copy found is hidden by the filters above. Press Clear the filters to see them."; }
  if (!list.length && !run.on) {
    const eng = Object.values(run.engines), allBad = eng.length && eng.every((e) => e.state === "bad" || e.state === "ask");
    $("resMsg").hidden = false;
    $("resMsg").textContent = eng.some((e) => e.state === "ask") ? "A search engine wants to check you're a person. Press Open to answer on its chip above, then Retry."
      : allBad ? (ENGINES.filter((e) => run.engines[e.id] && /^refused/.test(run.engines[e.id].note)).map((e) => e.name + " " + run.engines[e.id].note + ". ").join("") || "") + "The search engines didn't give anything this time. Press Open on one to see its page, or try again in a moment."
      : "No copy of this picture was found" + (OPT.small ? "." : " that is at least as big as yours.") + (OPT.depth !== "deep" ? " Settings has a deeper search." : "");
  }
}
function look(r) { const im = $("look").firstChild; im.referrerPolicy = "no-referrer"; im.onerror = () => { im.onerror = null; im.src = r.thumb; }; im.src = r.url; $("look").hidden = false; }
$("look").onclick = () => { $("look").hidden = true; $("look").firstChild.src = ""; };
function drawHistory() {
  const h = OPT.hist ? store.get("hist", []) : [], box = $("hist"); box.textContent = ""; $("histOff").hidden = !!OPT.hist; $("histMsg").hidden = !OPT.hist || h.length > 0; $("histClear").hidden = !h.length;
  for (const x of h) {
    const row = el("div", "hist"), im = el("img"); im.src = x.thumb || ""; im.alt = ""; row.appendChild(im);
    const t = el("div", "t", fmtPx(x.w, x.h) + (x.best ? "  →  " + fmtPx(x.best.w, x.best.h) : "  →  nothing bigger")); t.appendChild(el("small", null, new Date(x.at).toLocaleString() + (x.best ? " · " + x.best.host : "") + " · " + (x.n || 0) + " found")); row.appendChild(t);
    if (x.best) { const o = el("button", "ghost small", "Open"); o.type = "button"; o.onclick = () => openUrl(x.best.page || x.best.url); row.appendChild(o); const c = el("button", "ghost small", "Link"); c.type = "button"; c.onclick = () => copyText(x.best.url).then(() => toast("Link copied.")); row.appendChild(c); }
    const x2 = el("button", "ghost small", "✕"); x2.type = "button"; x2.title = "Take it off the history"; x2.onclick = () => { store.set("hist", store.get("hist", []).filter((y) => y.at !== x.at)); drawHistory(); }; row.appendChild(x2);
    box.appendChild(row);
  }
}

/* ---------------------------------------------------------------- wiring */
const guard = (fn) => async (...a) => { try { await fn(...a); } catch (e) { $("toast").hidden = true; toast(plain(e), true, 6000); } };
function show(tab) { for (const b of $("tabs").children) b.classList.toggle("on", b.dataset.tab === tab); for (const t of ["find", "hist", "set"]) $("tab-" + t).hidden = t !== tab; if (tab === "hist") drawHistory(); }
$("tabs").onclick = (e) => { const b = e.target.closest("button[data-tab]"); if (b) show(b.dataset.tab); };
$("bPick").onclick = () => $("pick").click();
$("pick").onchange = guard(async () => { const f = $("pick").files[0]; $("pick").value = ""; if (f) await setInput(f, { name: f.name }); });
$("bLink").onclick = guard(() => setInputFromLink($("link").value));
$("link").onkeydown = (e) => { if (e.key === "Enter") $("bLink").click(); };
$("bPaste").onclick = guard(async () => {
  if (DESK) { const c = await window.native.clip(); if (c && c.image) return setInput(await (await fetch(c.image)).blob(), { name: "pasted.png" }); if (c && /https?:\/\//.test(c.text || "")) return setInputFromLink(c.text); throw new Error("There is no picture or link on the clipboard."); }
  if (PHONE && window.AndroidNative.pasteImage && window.AndroidNative.pasteImage()) { const fs = await takeSharedFiles(), f = fs.find((x) => (x.type || "").startsWith("image/")); if (f) return setInput(f, { name: f.name }); }
  try { for (const it of await navigator.clipboard.read()) { const t = it.types.find((x) => x.startsWith("image/")); if (t) return setInput(await it.getType(t), { name: "pasted.png" }); } const txt = await navigator.clipboard.readText(); if (/https?:\/\//.test(txt)) return setInputFromLink(txt); } catch (e) {}
  throw new Error("There is no picture or link on the clipboard.");
});
addEventListener("paste", guard(async (e) => {
  if (e.target && e.target.id === "link") return;
  const f = [...((e.clipboardData && e.clipboardData.files) || [])].find((x) => x.type.startsWith("image/"));
  if (f) { e.preventDefault(); show("find"); return setInput(f, { name: f.name || "pasted.png" }); }
  const t = e.clipboardData && e.clipboardData.getData("text"); if (t && /^https?:\/\/\S+$/.test(t.trim())) { e.preventDefault(); show("find"); return setInputFromLink(t); }
}));
["dragover", "drop"].forEach((t) => document.addEventListener(t, (e) => e.preventDefault()));
document.addEventListener("dragover", () => $("drop").classList.add("over"));
document.addEventListener("dragleave", (e) => { if (!e.relatedTarget) $("drop").classList.remove("over"); });
document.addEventListener("drop", guard(async (e) => {
  $("drop").classList.remove("over"); show("find");
  const f = [...(e.dataTransfer.files || [])].find((x) => x.type.startsWith("image/") || /\.(jpe?g|png|webp|gif|avif|bmp)$/i.test(x.name));
  if (f) return setInput(f, { name: f.name });
  const u = e.dataTransfer.getData("text/uri-list") || e.dataTransfer.getData("text/plain"); if (u) return setInputFromLink(u);
}));
$("bGo").onclick = guard(async () => startSearch());
$("bStop").onclick = () => { stopSearch(); drawInput(); };
$("bNew").onclick = () => { stopSearch(); IN = null; RUN = null; if (DESK) window.native.engineClose(); drawInput(); drawResultsNow(); $("link").value = ""; };
$("oMirror").checked = !!OPT.mirror; $("oMirror").onchange = () => { OPT.mirror = $("oMirror").checked; saveOpt(); };
$("oCrop").checked = !!OPT.crop; $("oCrop").onchange = () => { OPT.crop = $("oCrop").checked; saveOpt(); };
drawHidden();
$("histClear").onclick = () => { store.set("hist", []); drawHistory(); };
$("histOn").onclick = () => { show("set"); $("oHist").scrollIntoView({ block: "center" }); };
// a yes/no question in the app's own look
function ask(text, yes, no) { return new Promise((res) => { $("askT").textContent = text; $("askYes").textContent = yes; $("askNo").textContent = no; $("ask").hidden = false;
  const done = (v) => { $("ask").hidden = true; $("askYes").onclick = $("askNo").onclick = null; res(v); }; $("askYes").onclick = () => done(true); $("askNo").onclick = () => done(false); }); }
$("oHist").checked = !!OPT.hist;
$("oHist").onchange = async () => {
  OPT.hist = $("oHist").checked; saveOpt();
  if (!OPT.hist && store.get("hist", []).length) {
    const n = store.get("hist", []).length;
    if (await ask("History is off now. Delete the " + n + " picture" + (n === 1 ? "" : "s") + " already kept in it?", "Delete them", "Keep them")) { store.set("hist", []); toast("History deleted."); }
  }
  drawHistory();
};
$("bFolder").onclick = () => NATIVE.folder();
$("folderRow").hidden = !DESK;
$("saveHint").textContent = DESK ? "Into the folder in Settings → Where files are saved." : "Into Download/aGoldenFinder.";
// the real folder (Settings → Where files are saved), once the app says it
if (DESK && window.trayOpt) window.trayOpt({ __x: "folder", v: "get" }).then((r) => { if (r && r.dir) $("saveHint").textContent = "Into " + r.dir + " (or another folder: Settings → Where files are saved)."; }, () => {});
for (const [id, k] of [["oPages", "pages"], ["oLoose", "loose"], ["oSmall", "small"], ["oAuto", "auto"], ["oSave", "save"]]) { $(id).checked = !!OPT[k]; $(id).onchange = () => { OPT[k] = $(id).checked; saveOpt(); }; }
(function () {
  const box = $("engSet");
  for (const e of ENGINES) {
    const row = el("div", "sw"), t = el("div", "t", e.name); t.appendChild(el("small", null, e.hint)); row.appendChild(t);
    const lab = el("label", "tg"), inp = el("input"); inp.type = "checkbox"; inp.checked = !!OPT.eng[e.id]; inp.onchange = () => { OPT.eng[e.id] = inp.checked; saveOpt(); }; lab.appendChild(inp); lab.appendChild(el("i")); row.appendChild(lab); box.appendChild(row);
  }
  const d = $("depth"), paint = () => { d.textContent = ""; for (const k of Object.keys(DEPTH)) { const b = el("button", OPT.depth === k ? "on" : "", DEPTH[k].label); b.type = "button"; b.onclick = () => { OPT.depth = k; saveOpt(); paint(); }; d.appendChild(b); } const L = DEPTH[OPT.depth] || DEPTH.normal; $("depthHint").textContent = "Checks up to " + L.imgs + " pictures and opens up to " + L.pages + " pages. Deeper takes longer."; };
  paint();
})();
window.__agBack = () => { if (!$("look").hidden) { $("look").click(); return true; } return false; };
window.__sharedText = (t) => { show("find"); guard(() => setInputFromLink(t))(); };
(async function () {
  initUpdates();
  const shared = guard(async () => { const fs = await takeSharedFiles(); const f = fs.find((x) => (x.type || "").startsWith("image/")); if (f) { show("find"); await setInput(f, { name: f.name }); } });
  window.__sharedArrived = shared; shared();
  drawHistory();

})();
