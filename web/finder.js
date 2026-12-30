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
// phone + tablet round (owner 12-19, pick B): the phone's width classes; text size zooms the page, and a page wider than the screen widens innerWidth, so the screen's width counts too
function fFit() { if (!PHONE) return; const z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1, w = Math.min(innerWidth, screen.width || innerWidth) / z, c = document.documentElement.classList; c.toggle("fP", w < 600); c.toggle("fN", w < 360); c.toggle("fT", w >= 700); c.toggle("fW", w >= 1000); }
fFit(); addEventListener("resize", fFit); setTimeout(fFit, 500);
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
const OPT = Object.assign({ pages: false, loose: false, small: false, auto: false, save: false, depth: "normal", sort: "size", ai: false, hist: false, mirror: false, crop: false, clean: false, lib: false, clip: false, hide: [] }, store.get("opt", {}));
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
/* For "clean" copies: a 64 x 64 grey picture of the whole frame, brightness and contrast evened out, so copies of the
   same picture can be laid over each other whatever their size; and how many rows or columns at each edge are one flat
   colour (a border or frame). */
const GN = 64;
function gray(im, flip) {
  const c = document.createElement("canvas"); c.width = GN; c.height = GN; const x = c.getContext("2d", { willReadFrequently: true }); x.imageSmoothingQuality = "high";
  if (flip) { x.translate(GN, 0); x.scale(-1, 1); } x.drawImage(shrink(im, 256), 0, 0, GN, GN);
  const d = x.getImageData(0, 0, GN, GN).data, g = new Float32Array(GN * GN); let sum = 0;
  for (let i = 0; i < GN * GN; i++) { g[i] = d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114; sum += g[i]; }
  const mean = sum / (GN * GN); let v = 0; for (let i = 0; i < GN * GN; i++) v += (g[i] - mean) * (g[i] - mean); const sd = Math.sqrt(v / (GN * GN)) || 1;
  // flat edges, measured before evening out: a row or column whose pixels all sit within a few grey levels
  const flat = (get) => { let n = 0; for (; n < GN / 3; n++) { let lo = 255, hi = 0; for (let k = 0; k < GN; k++) { const q = get(n, k); if (q < lo) lo = q; if (q > hi) hi = q; } if (hi - lo > 10) break; } return n; };
  const edge = [flat((n, k) => g[n * GN + k]), flat((n, k) => g[(GN - 1 - n) * GN + k]), flat((n, k) => g[k * GN + n]), flat((n, k) => g[k * GN + GN - 1 - n])];
  for (let i = 0; i < GN * GN; i++) g[i] = (g[i] - mean) / sd * 50;
  return { g, edge };
}
/* Which copies carry something the others don't (a watermark, a logo, added text): every copy of the same picture is
   compared with the middle value of all of them, block by block. A copy with a few blocks far off, while the rest
   matches, gets mark = where; one that matches everywhere gets clean. It takes at least three pictures (yours counts),
   and it is a guess: it only tags, it never hides. */
function markScan(run) {
  const L = run.res.filter((r) => r.g && KIND_RANK[r.kind] === 0), all = IN && IN.g ? [{ g: IN.g.g, mine: true }].concat(L.map((r) => ({ g: r.g.g, r }))) : [];
  const key = L.length + ":" + (IN ? IN.blobUrl : ""); if (run.markKey === key) return; run.markKey = key;
  for (const r of L) { r.mark = ""; r.cleanOk = false; r.border = !!(IN && IN.g && r.g.edge.some((e, i) => e >= 2 && e > IN.g.edge[i] + 1)); }
  if (IN) IN.mark = "";
  if (all.length < 3) return;
  const n = all.length, med = new Float32Array(GN * GN), col = new Float32Array(n);
  for (let i = 0; i < GN * GN; i++) { for (let k = 0; k < n; k++) col[k] = all[k].g[i]; const t = Array.prototype.slice.call(col).sort((a, b) => a - b); med[i] = n % 2 ? t[(n - 1) / 2] : (t[n / 2 - 1] + t[n / 2]) / 2; }
  const B = 8, S = GN / B;
  for (const a of all) {
    const blocks = []; for (let by = 0; by < B; by++) for (let bx = 0; bx < B; bx++) { let d = 0; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = (by * S + y) * GN + bx * S + x; d += Math.abs(a.g[i] - med[i]); } blocks.push(d / (S * S)); }
    const base = blocks.slice().sort((x, y) => x - y)[B * B / 2], hot = []; blocks.forEach((d, i) => { if (d > Math.max(14, base * 4)) hot.push(i); });
    let where = "";
    if (hot.length >= 1 && hot.length <= 12 && base < 9) { const cx = hot.reduce((t, i) => t + (i % B), 0) / hot.length, cy = hot.reduce((t, i) => t + Math.floor(i / B), 0) / hot.length;
      where = (cy < 2.5 ? "top" : cy > 4.5 ? "bottom" : "middle") + (cx < 2.5 ? " left" : cx > 4.5 ? " right" : cy < 2.5 || cy > 4.5 ? "" : ""); }
    if (a.mine) IN.mark = where; else { a.r.mark = where; a.r.cleanOk = !where && !a.r.border && base < 9; }
  }
}
const dirty = (r) => !!(r.mark || r.border);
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

async function setInput(blob, info, fromQueue) {
  info = info || {}; if (!fromQueue) QC = null;
  let im; try { im = await decode(blob); } catch (e) { throw new Error("That file isn't a picture this app can open."); }
  const { w, h } = dimsOf(im);
  if (w < 24 || h < 24) throw new Error("That picture is too small to look up.");
  const m = mini(im); m.hash = hashOf(m); m.flip = hashOf(m, 0, 0, m.w, m.h, true);
  const send = shrink(im, 1400).toDataURL("image/jpeg", 0.9);
  let b64m = "", b64c = "";       // for "Search deeper": a mirrored copy, and the middle 70 %
  try { const c0 = shrink(im, 1400), cm = document.createElement("canvas"); cm.width = c0.width; cm.height = c0.height; const xm = cm.getContext("2d"); xm.translate(cm.width, 0); xm.scale(-1, 1); xm.drawImage(c0, 0, 0); b64m = cm.toDataURL("image/jpeg", 0.9).split(",")[1];
    const cc = document.createElement("canvas"), cw = Math.round(c0.width * 0.7), ch = Math.round(c0.height * 0.7); cc.width = cw; cc.height = ch; cc.getContext("2d").drawImage(c0, Math.round((c0.width - cw) / 2), Math.round((c0.height - ch) / 2), cw, ch, 0, 0, cw, ch); b64c = cc.toDataURL("image/jpeg", 0.9).split(",")[1]; } catch (e) {}
  stopSearch();
  let g0 = null; try { g0 = gray(im); } catch (e) {}
  IN = { blob, blobUrl: URL.createObjectURL(blob), g: g0, w, h, mini: m, thumb: thumbUrl(im, 420), small: thumbUrl(im, 110), b64: send.split(",")[1], b64m, b64c, url: info.url || "", page: info.page || "", name: info.name || "", bytes: blob.size, type: blob.type || "" };
  if (im.close) im.close();
  RUN = null; drawInput(); drawResults();

  if (OPT.auto || (fromQueue && Q.filter((x) => x.state === "wait" || x.state === "run").length > 1)) startSearch();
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

/* ✨ AI's guess (Settings → AI/Internet: who answers is picked there): the AI looks at the picture and says what it is and
   where it comes from (the artist, the game or show, the photographer, the original post…). That's shown under your
   picture, and its words are searched as text on Bing Images too, which finds originals that a picture search misses
   (the original is often much bigger and posted somewhere the copy never was). */
async function aiGuess(run) {
  if (!OPT.ai || !AGC.ready() || !NATIVE.kind) return;
  run.ai = { state: "run" }; run.enginesLeft++; drawInput();          // the search isn't over until the AI's searches are done
  try {
    const req = { model: "claude-haiku-5-5", max_tokens: 500, tools: [{ name: "guess", description: "Report the answer.", input_schema: { type: "object", properties: {
        what: { type: "string", description: "What the picture is, in a few words" }, source: { type: "string", description: "Where it most likely comes from: artist, game, film, show, photographer, brand or site; empty when unknown" },
        queries: { type: "array", items: { type: "string" }, description: "Up to 3 text searches that would find the original picture" } }, required: ["what", "source", "queries"] } }], tool_choice: { type: "auto" }, system: "Answer only by calling the guess tool, with nothing else.",
      messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: "image/jpeg", data: IN.thumb.split(",")[1] } }, { type: "text", text: "Someone wants to find the original, biggest version of this picture on the web. What is it, and where does it most likely come from (artist, game, film, show, photographer, brand, website)? Then write up to 3 text searches (a few words each) that would find the original picture on an image search engine. If you can't tell its source, leave source empty and make the searches describe the picture." }] }] };
    const j = await AGC.ask("agoldenfinder", req);
    const g = AGC.tool(j); if (!g) throw new Error("no answer"); if (RUN !== run) return;
    run.ai = { state: "ok", what: String(g.what || ""), source: String(g.source || "") };
    const qs = (Array.isArray(g.queries) ? g.queries : []).map((q) => String(q).trim()).filter(Boolean).slice(0, 3);

    drawInput();
    for (const q of qs) {
      if (RUN !== run || !run.on) break;
      try { const r = await engineSearch("bingtext", { url: "https://www.bing.com/images/search?q=" + enc(q) + "&qft=+filterui:imagesize-wallpaper", wait: 14000 }); if (RUN === run && r && r.ok) feed(run, r.urls || [], "AI's guess"); }
      catch (e) {}
    }
  } catch (e) { if (RUN === run) { run.ai = { state: "bad", note: plain(e) }; drawInput(); } }
  finally { if (RUN === run) { run.enginesLeft--; if (!run.on && !run.stopped && (run.imgs.length || run.pages.length)) run.on = true; pump(run); } }
}
function stopSearch() { if (RUN && RUN.on) { RUN.on = false; RUN.stopped = true; drawStatus(); } }
function startSearch() {
  if (!IN) return;
  if (!ENGINES.some((e) => OPT.eng[e.id])) { toast("Switch on at least one search engine first: Settings → Where to look.", true, 7000); return; }
  if (!AGC.net()) { toast("Internet is off in this app (Settings → AI/Internet): a search goes to the search engines.", true, 7000); return; }
  if (!NATIVE.kind) { toast("Searching works in the Windows and Linux apps.", true, 6000); }
  stopSearch();
  const lim = DEPTH[OPT.depth] || DEPTH.normal;
  const run = RUN = { on: true, id: Date.now(), lim, imgs: [], pages: [], seen: new Set(), seenPage: new Set(), meta: new Map(), res: [], keys: new Set(), doneImgs: 0, donePages: 0, active: 0, engines: {}, enginesLeft: 0, t0: Date.now() };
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
    if (rel.kind === "same" || rel.kind === "mirror") { try { o.g = gray(im, rel.kind === "mirror"); } catch (e) {} }
    if ((rel.kind === "same" || rel.kind === "mirror") && k >= 1.25) { const q = enlarged(im); if (q) { o.e1 = q.e1; o.fall = q.fall; o.soft = q.soft; } }
    run.res.push(o); drawResults();
  } finally { if (im.close) im.close(); }
}
/* Where a picture comes from: the date and the author a page gives about itself (its own tags, or a date in its
   address). Nothing is guessed: a page that says nothing gives nothing. */
function pageMeta(html, url) {
  const head = html.slice(0, 500000), m = (re) => { const x = re.exec(head); return x ? x[1].trim() : ""; };
  const tag = (names) => { for (const n of names) { const v = m(new RegExp("<meta[^>]+(?:property|name|itemprop)=[\"']" + n + "[\"'][^>]*content=[\"']([^\"']+)", "i")) || m(new RegExp("<meta[^>]+content=[\"']([^\"']+)[\"'][^>]*(?:property|name|itemprop)=[\"']" + n + "[\"']", "i")); if (v) return v; } return ""; };
  const ds = tag(["article:published_time", "datePublished", "og:published_time", "dc\\.date", "dcterms\\.created", "pubdate", "uploadDate", "parsely-pub-date", "date"]) || m(/"datePublished"\s*:\s*"([^"]+)"/i) || m(/"uploadDate"\s*:\s*"([^"]+)"/i) || m(/"dateCreated"\s*:\s*"([^"]+)"/i) || m(/<time[^>]+datetime=["']([^"']+)/i);
  let t = Date.parse(ds); if (!(t > 0)) { const u = /\/((?:19|20)\d\d)[\/-](\d{1,2})(?:[\/-](\d{1,2}))?\//.exec(url || ""); t = u ? Date.UTC(+u[1], +u[2] - 1, +(u[3] || 1)) : 0; }
  if (!(t > Date.UTC(1995, 0, 1) && t < Date.now() + 864e5)) t = 0;
  let author = tag(["author", "article:author", "twitter:creator", "dc\\.creator", "parsely-author"]) || m(/"author"\s*:\s*\{[^}]*?"name"\s*:\s*"([^"]+)"/i) || m(/"author"\s*:\s*"([^"]+)"/i);
  if (/^https?:/i.test(author)) author = decodeURIComponent(author.replace(/[\/?#]+$/, "").split("/").pop() || "");
  author = author.replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/<[^>]*>/g, "").trim().slice(0, 60);
  return { t, author };
}
const metaOf = (run, r) => (r.page && run.meta && run.meta.get(r.page)) || null;
/** The earliest dated page among the copies of the same picture (wider ones count: the original is often wider). */
function sourceOf(run) {
  const L = run.res.filter((r) => KIND_RANK[r.kind] <= 1).map((r) => ({ r, m: metaOf(run, r) })).filter((x) => x.m && x.m.t).sort((a, b) => a.m.t - b.m.t);
  if (!L.length) return null;
  const seen = new Set([L[0].r.host]), then = []; for (const x of L.slice(1)) { if (seen.has(x.r.host)) continue; seen.add(x.r.host); then.push(x); }
  return { first: L[0], author: L[0].m.author || (L.find((x) => x.m.author) || { m: {} }).m.author || "", then };
}
const fmtDay = (t) => new Date(t).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
async function readPage(run, p) {
  run.donePages++;
  const r = await grab(p.url, { max: 3e6, cut: true, accept: "text/html,application/xhtml+xml,*/*;q=0.8", timeout: 15000 });
  if (RUN !== run || !run.on || !r.ok) return;
  if (/^image\//.test(r.type || "")) { queueImage(run, r.url || p.url, 6, p.from, ""); return; }
  const html = new TextDecoder().decode(r.bytes);
  try { const pm = pageMeta(html, r.url || p.url); if (pm.t || pm.author) { run.meta.set(r.url || p.url, pm); run.meta.set(p.url, pm); } } catch (e) {}
  for (const c of pageImages(html, r.url || p.url, run.lim.per)) for (const [i, v] of upgrades(c.url).entries()) queueImage(run, v, Math.min(7, c.score * 0.6) + (v === c.url ? 0 : 1 - i * 0.2), p.from, r.url || p.url);
}
function finish(run) {
  if (!run.on) return; run.on = false; run.took = Date.now() - run.t0;
  drawInput(); drawResults(); drawStatus();
  const best = bestOf(run);

  qDone(run);
  if (!OPT.hist) return;                                    // History is off: nothing is kept
  const h = store.get("hist", []); h.unshift({ at: Date.now(), thumb: IN.small, w: IN.w, h: IN.h, n: run.res.length, best: best ? { url: best.url, w: best.w, h: best.h, host: best.host, page: best.page || "" } : null }); store.set("hist", h.slice(0, 25)); drawHistory();
  if (OPT.lib && best && best.w * best.h > IN.w * IN.h * 1.02) keep(best, true).catch(() => {});
  else if (OPT.save && best && best.w * best.h > IN.w * IN.h * 1.02) saveResult(best, true);
}
const KIND_RANK = { same: 0, mirror: 0, wider: 1, edited: 2, part: 3 };
function sorted(run) {
  const list = run.res.slice();
  if (OPT.sort === "match") list.sort((a, b) => KIND_RANK[a.kind] - KIND_RANK[b.kind] || a.d - b.d || b.w * b.h - a.w * a.h);
  else if (OPT.sort === "site") list.sort((a, b) => String(a.host).localeCompare(String(b.host)) || b.w * b.h - a.w * a.h);
  else list.sort((a, b) => (KIND_RANK[a.kind] > 0) - (KIND_RANK[b.kind] > 0) || (OPT.clean ? dirty(a) - dirty(b) : 0) || b.w * b.h - a.w * a.h || b.bytes - a.bytes);
  return list;
}
/** The pick: the biggest copy of the same picture that isn't just an enlarged small one. */
function bestOf(run) {
  const same = run.res.filter((r) => KIND_RANK[r.kind] === 0).sort((a, b) => b.w * b.h - a.w * a.h || b.bytes - a.bytes);
  if (!same.length) return null;
  const real = same.find((r) => !r.soft);          // the biggest one may be a small copy blown up: a real one close to its size wins
  const pick = same[0].soft && real && real.w >= same[0].w * 0.6 ? real : same[0];
  // "Prefer copies without a watermark or border": a clean one wins when it is still bigger than yours and not tiny next to the pick
  if (OPT.clean && dirty(pick)) { const inPx = IN ? IN.w * IN.h : 0, c = same.find((r) => !r.soft && !dirty(r) && r.w * r.h > inPx * 1.02 && r.w >= pick.w * 0.5); if (c) return c; }
  return pick;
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
  $("srcCard").hidden = !IN; $("fStart").hidden = !!IN; $("fRes").hidden = !IN || !RUN; drawQueue();
  if (!IN) { drawStart(); return; }
  $("srcImg").src = IN.thumb; $("srcSize").textContent = fmtPx(IN.w, IN.h);
  $("srcMeta").textContent = "· " + fmtMP(IN.w, IN.h) + " · " + fmtSize(IN.bytes) + (IN.url ? " · " + hostOf(IN.url) : IN.name ? " · " + IN.name.slice(0, 40) : "");
  const ai = RUN && RUN.ai; $("srcAi").hidden = !ai;
  if (ai) $("srcAi").textContent = ai.state === "run" ? "✨ " + AGC.name() + " is looking at it…" : ai.state === "ok" ? "✨ " + ai.what + (ai.source ? " · from " + ai.source : "") : "✨ " + AGC.name() + " couldn't help this time: " + (ai.note || "");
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
const FILT = { kind: "all", size: "any", type: "any", clean: "any" };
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
  if (FILT.clean === "clean" && dirty(r)) return false;
  return true;
}
function drawFilters(all) {
  const box = $("resFilt"); box.textContent = ""; box.hidden = !all.length; if (!all.length) return;
  const group = (label, opts, key) => { const g = el("div", "fg"); g.appendChild(el("span", "fl", label)); const c = el("div", "chips");
    for (const [v, t] of opts) { const b = el("button", FILT[key] === v ? "on" : "", t); b.type = "button"; b.onclick = () => { FILT[key] = v; drawResultsNow(); }; c.appendChild(b); } g.appendChild(c); box.appendChild(g); };
  group("Show", F_KIND, "kind"); group("Size", F_SIZE, "size");
  if (all.some(dirty)) group("Clean", [["any", "Any"], ["clean", "No mark or border"]], "clean"); else FILT.clean = "any";
  const types = [...new Set(all.map((r) => String(r.type || "").toLowerCase().replace("jpeg", "jpg")).filter(Boolean))].sort();
  if (types.indexOf(FILT.type) < 0) FILT.type = "any";
  if (types.length > 1) group("Type", [["any", "Any"]].concat(types.map((t) => [t, t.toUpperCase()])), "type");
  const g = el("div", "fg"); g.appendChild(el("span", "fl", "Sort")); const c = el("div", "chips");
  for (const [v, t] of [["size", OPT.clean ? "Best first (clean, then biggest)" : "Biggest first"], ["match", "Closest match"], ["site", "By site"]]) { const b = el("button", OPT.sort === v ? "on" : "", t); b.type = "button"; b.onclick = () => { OPT.sort = v; saveOpt(); drawResultsNow(); }; c.appendChild(b); }
  g.appendChild(c); box.appendChild(g);
  const nHid = all.filter((r) => OPT.hide.indexOf(r.host) >= 0).length;
  if (nHid || FILT.kind !== "all" || FILT.size !== "any" || FILT.type !== "any" || FILT.clean !== "any") { const g2 = el("div", "fg"), c2 = el("div", "chips");
    if (FILT.kind !== "all" || FILT.size !== "any" || FILT.type !== "any" || FILT.clean !== "any") { const b = el("button", "", "Clear the filters"); b.type = "button"; b.onclick = () => { FILT.kind = "all"; FILT.size = "any"; FILT.type = "any"; FILT.clean = "any"; drawResultsNow(); }; c2.appendChild(b); }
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
  $("resHead").hidden = !run || !run.res.length; $("resMsg").hidden = true; bestBox.hidden = true; $("fRes").hidden = !run || !IN; $("resCols").hidden = true;
  if (!run) return;
  markScan(run);
  const all = sorted(run), list = all.filter(passes), best = bestOf(run), inPx = IN.w * IN.h;
  drawFilters(all);
  $("resTitle").textContent = all.length + " cop" + (all.length === 1 ? "y" : "ies") + " found" + (list.length !== all.length ? " · " + list.length + " shown" : "");
  if (best) {
    bestBox.hidden = false; bestBox.textContent = "";
    const bigger = best.w * best.h > inPx * 1.02;
    bestBox.appendChild(el("div", "sec", "The best copy, against yours")); bestBox.firstChild.style.marginTop = "0";
    // the same compare box is kept while this copy stays the best one, so the handle and the zoom don't jump back as results come in
    if (!bestBox.__cmp || bestBox.__for !== best.url + "|" + IN.blobUrl) { bestBox.__cmp = cmpBox(IN.blobUrl, best, "yours · " + fmtPx(IN.w, IN.h), fmtPx(best.w, best.h)); bestBox.__for = best.url + "|" + IN.blobUrl; }
    bestBox.appendChild(bestBox.__cmp); bestBox.appendChild(el("div", "kv", "Drag the handle; the wheel zooms both together. Double-click puts it back."));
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
    { const kp = el("button", "ghost", inLib(best) ? "In the Library ✓" : "Keep in the Library"); kp.type = "button"; kp.onclick = guard(() => keep(best)); acts.appendChild(kp); }
    const cb = el("button", "ghost", "Compare, full window"); cb.type = "button"; cb.onclick = () => cmpOpen(best); acts.appendChild(cb);
    if (best.mark || best.border) inf.appendChild(el("div", "kv", best.border ? "This copy has a border or frame the others don't." : "A part of this copy (" + best.mark + ") differs from the other copies: often a watermark, a logo or added text."));
    else if (best.cleanOk) inf.appendChild(el("div", "kv", "Clean: it matches the other copies everywhere (no watermark, border or added text spotted)."));
    if (IN.mark) inf.appendChild(el("div", "kv", "Your own copy differs from the others at the " + IN.mark + ": it may carry a watermark or text the original doesn't have."));
    inf.appendChild(acts); bestBox.appendChild(inf);
    // where it comes from: the earliest page that gives a date, and the author that page names
    const src = sourceOf(run), sb = el("div", "srcbox"); sb.appendChild(el("div", "sec", "Where it comes from"));
    const row = (k, v, url) => { const d = el("div", "sr"); d.appendChild(el("span", null, k)); const b = el("b", null, v); if (url) { const o = el("button", "link", "Open"); o.type = "button"; o.onclick = () => openUrl(url); b.appendChild(o); } d.appendChild(b); sb.appendChild(d); };
    if (src) { row("Earliest post", fmtDay(src.first.m.t) + " · " + src.first.r.host, src.first.r.page);
      row("Likely author", src.author ? "“" + src.author + "” (the name that page gives)" : "No page names one.");
      if (src.then.length) row("Then seen on", src.then.map((x) => x.r.host + " (" + new Date(x.m.t).getFullYear() + ")").join(", "));
      sb.appendChild(el("div", "kv", "Dates and names come from the pages themselves. The earliest page found isn't always the first post: a page with no date can be older.")); }
    else sb.appendChild(el("div", "kv", run.on ? "Looking for a page that gives a date…" : OPT.pages ? "None of the pages that show it gives a date." : "Switch on \"Look inside the pages that show it\" to read the pages' dates and authors."));
    bestBox.appendChild(sb);
  }
  $("resCols").hidden = !list.length;
  for (const r of list) {
    const c = el("div", "r" + (r === best ? " top" : "")), pv = el("div", "pv"), im = el("img"); im.src = r.thumb; im.alt = ""; im.loading = "lazy"; pv.appendChild(im); pv.onclick = () => look(r); c.appendChild(pv);
    const sz = el("div", "sz", fmtPx(r.w, r.h)); sz.appendChild(el("small", null, fmtMP(r.w, r.h) + " · " + fmtSize(r.bytes))); c.appendChild(sz);
    c.appendChild(el("div", "ty", (r.type || "").toUpperCase()));
    const ho = el("div", "ho", r.host); ho.title = r.url; if (r.from) ho.appendChild(el("small", null, "via " + r.from)); c.appendChild(ho);
    const tags = el("div", "tags"), px = (r.w * r.h) / inPx;
    if (px > 1.02) tags.appendChild(el("span", "tag g", r.ratio >= 1.95 ? "×" + r.ratio.toFixed(1) + " bigger" : "+" + Math.round((px - 1) * 100) + "% pixels")); else if (px < 0.98) tags.appendChild(el("span", "tag", "smaller")); else tags.appendChild(el("span", "tag", "same size"));
    const kt = KIND_TEXT[r.kind]; tags.appendChild(el("span", "tag " + kt[1], kt[0]));
    if (r.soft) { const t = el("span", "tag w", "Enlarged?"); t.title = "No more detail than a smaller copy would have: it may have been blown up."; tags.appendChild(t); }
    c.appendChild(tags);
    const cl = el("div", "cl"); if (r.border) { const t = el("span", "tag m", "Border"); t.title = "This copy has flat edges yours doesn't: a border or a frame."; cl.appendChild(t); }
    if (r.mark) { const t = el("span", "tag m", "Mark?"); t.title = "A part of this copy (" + r.mark + ") differs from the other copies: often a watermark, a logo or added text. A guess from comparing the copies."; cl.appendChild(t); }
    if (r.cleanOk) { const t = el("span", "tag c", "Clean"); t.title = "Matches the other copies everywhere."; cl.appendChild(t); }
    c.appendChild(cl);
    const ra = el("div", "ra"), lk = (t, tip, fn) => { const b = el("button", "link", t); b.type = "button"; if (tip) b.title = tip; b.onclick = fn; ra.appendChild(b); return b; };
    lk(r.saved ? "Saved ✓" : "Save", "", () => saveResult(r));
    lk("Compare", "Your picture against this copy, split by a handle you drag", () => cmpOpen(r));
    lk(inLib(r) ? "Kept ✓" : "Keep", "Saves it into your folder and lists it in the Library tab", guard(() => keep(r)));
    lk(r.page ? "Page" : "Open", r.page || r.url, () => openUrl(r.page || r.url));
    lk("Link", "Copy the picture's link", () => copyText(r.url).then(() => toast("Link copied.")));
    lk("Search from this", "Looks this copy up instead of your picture", guard(() => setInputFromLink(r.url)));
    lk("Hide " + r.host, "Hides every copy from " + r.host + " (now and in later searches). Settings → Hidden sites brings it back.", () => { if (OPT.hide.indexOf(r.host) < 0) { OPT.hide.push(r.host); OPT.hide = OPT.hide.slice(-300); saveOpt(); drawHidden(); } drawResultsNow(); toast(r.host + " is hidden. Settings → Hidden sites brings it back."); });
    c.appendChild(ra); box.appendChild(c);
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
/* Compare: your picture laid over a found copy, split by a handle you drag. Both are fitted into the same box, so the
   same spot of each lines up when they are the same picture; the wheel zooms both together around the pointer, dragging
   with the right button (or two fingers) isn't needed: a double-click puts the zoom back. */
function cmpBox(mineSrc, r, lMine, lTheirs) {
  const box = el("div", "cmp"), under = el("div", "ly"), over = el("div", "ly"), a = el("img"), b = el("img"), hd = el("div", "hd");
  b.referrerPolicy = "no-referrer"; b.onerror = () => { b.onerror = null; b.src = r.thumb; }; b.src = r.url; a.src = mineSrc; a.alt = b.alt = "";
  under.appendChild(b); over.appendChild(a); box.append(under, over, hd, el("span", "lb l", lMine), el("span", "lb rt", lTheirs));
  let x = 0.5, z = 1, ox = 0, oy = 0;
  const put = () => { over.style.clipPath = "inset(0 " + (100 - x * 100) + "% 0 0)"; hd.style.left = "calc(" + x * 100 + "% - 1px)"; const t = "translate(" + ox + "px," + oy + "px) scale(" + z + ")"; a.style.transform = t; b.style.transform = t; };
  const at = (e) => { const q = box.getBoundingClientRect(); x = Math.max(0.02, Math.min(0.98, (e.clientX - q.left) / q.width)); put(); };
  box.onpointerdown = (e) => { box.setPointerCapture(e.pointerId); at(e); box.onpointermove = at; };
  box.onpointerup = box.onpointercancel = () => { box.onpointermove = null; };
  box.addEventListener("wheel", (e) => { e.preventDefault(); const q = box.getBoundingClientRect(), k = (document.documentElement.style.zoom && parseFloat(getComputedStyle(document.documentElement).zoom)) || 1, px = (e.clientX - q.left) / k, py = (e.clientY - q.top) / k, nz = Math.max(1, Math.min(12, z * (e.deltaY < 0 ? 1.2 : 1 / 1.2)));
    ox = px - (px - ox) * (nz / z); oy = py - (py - oy) * (nz / z); z = nz; if (z === 1) { ox = 0; oy = 0; } put(); }, { passive: false });
  box.ondblclick = () => { z = 1; ox = 0; oy = 0; put(); };
  box.reset = box.ondblclick; put(); return box;
}
function cmpOpen(r) {
  if (!IN) return; const b = $("cmpB"); b.textContent = ""; const c = cmpBox(IN.blobUrl, r, "yours · " + fmtPx(IN.w, IN.h), fmtPx(r.w, r.h) + " · " + r.host); b.appendChild(c);
  $("cmpT").textContent = fmtPx(r.w, r.h) + " · " + r.host + (r.kind !== "same" ? " · " + KIND_TEXT[r.kind][0] + ": the two may not line up exactly" : ""); $("cmpR").onclick = () => c.reset(); $("cmpO").hidden = false;
}
$("cmpX").onclick = () => { $("cmpO").hidden = true; $("cmpB").textContent = ""; };
addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("cmpO").hidden) $("cmpX").click(); });

/* Several pictures at once: they wait in a queue and are searched one after the other. With more than one waiting, each
   search starts by itself. A finished one can be opened again from the strip (its copies are kept until the app closes
   or you press Another picture). A link, or "Search from this", is looked up right away; the queue goes on after it. */
let Q = [], QC = null;
const qBusy = () => !!(RUN && RUN.on);
async function qNext() {
  const it = Q.find((x) => x.state === "wait"); if (!it || qBusy()) return;
  it.state = "run"; QC = it;
  try { await setInput(it.file, { name: it.file.name }, true); it.IN = IN; it.thumb = IN.small; if (!RUN) startSearch(); }
  catch (e) { it.state = "bad"; it.note = plain(e); QC = null; drawQueue(); return qNext(); }
  drawQueue();
}
function qAdd(files) {
  const L = files.filter((f) => (f.type || "").startsWith("image/") || /\.(jpe?g|png|webp|gif|avif|bmp)$/i.test(f.name || "")).slice(0, 200);
  if (!L.length) throw new Error("There is no picture in what you gave.");
  if (L.length === 1 && !Q.some((x) => x.state === "wait") && !qBusy()) { Q.push({ file: L[0], state: "one" }); QC = Q[Q.length - 1]; return setInput(L[0], { name: L[0].name }, true).then(() => { QC.IN = IN; QC.thumb = IN.small; QC.state = RUN ? "run" : "one"; drawQueue(); }); }
  for (const f of L) Q.push({ file: f, state: "wait" });
  toast(L.length === 1 ? "Added to the queue." : L.length + " pictures added to the queue."); drawQueue(); return qNext();
}
function qDone(run) { if (QC && QC.IN === IN) { QC.RUN = run; QC.state = "done"; } drawQueue(); if (Q.some((x) => x.state === "wait")) setTimeout(qNext, 700); }
function drawQueue() {
  const box = $("queue"); if (!box) return; const L = Q.filter((x) => x.state !== "one" || x.RUN || x === QC); box.textContent = ""; box.hidden = Q.length < 2;
  if (Q.length < 2) return;
  const done = Q.filter((x) => x.state === "done" || x.state === "bad").length;
  box.appendChild(el("b", null, (window.tl || ((t, a, b) => t.replace("{1}", a).replace("{2}", b)))("Queue · {1} of {2}", Math.min(Q.length, done + (qBusy() ? 1 : 0)), Q.length)));
  Q.forEach((it, i) => { const b = el("button", it === QC && it.state !== "done" ? "run" : it.state); b.type = "button"; if (it.thumb) b.style.backgroundImage = "url(" + it.thumb + ")";
    b.appendChild(el("i", null, it.state === "done" ? "✓" : it.state === "bad" ? "✕" : it === QC ? "now" : "…")); b.title = (it.file.name || "") + (it.note ? " · " + it.note : "");
    b.onclick = () => { if (qBusy()) { toast("A search is running. Wait for it, or press Stop."); return; } if (!it.IN) return; QC = it; IN = it.IN; RUN = it.RUN || null; drawInput(); drawResultsNow(); };
    box.appendChild(b); });
}
/* folders dropped on the window: every picture inside (two levels deep, 200 at most) */
async function droppedFiles(dt) {
  const out = [], items = [...(dt.items || [])].map((i) => (i.webkitGetAsEntry ? i.webkitGetAsEntry() : null)).filter(Boolean);
  if (!items.some((e) => e.isDirectory)) return [...(dt.files || [])];
  const walk = async (e, depth) => { if (out.length >= 200) return;
    if (e.isFile) { await new Promise((res) => e.file((f) => { out.push(f); res(); }, res)); return; }
    if (!e.isDirectory || depth > 2) return; const rd = e.createReader();
    for (;;) { const part = await new Promise((res) => rd.readEntries(res, () => res([]))); if (!part.length) break; for (const c of part) await walk(c, depth + 1); } };
  for (const e of items) await walk(e, 0);
  return out;
}

/* The screen before a picture: the switches of Settings within reach (the same switches: flipping one here flips it
   there), and the last searches. */
function drawStart() {
  const mirror = (box, rows) => { box.textContent = ""; for (const row of rows) { const inp = row.querySelector('input[type="checkbox"]'), t = row.querySelector(".t"); if (!inp || !t) continue;
      const name = [...t.childNodes].filter((n) => n.nodeType === 3 || (n.nodeType === 1 && n.tagName !== "SMALL")).map((n) => n.textContent).join("").trim(), sm = t.querySelector("small");
      const d = el("div", "qs"), lab = el("label", "tg"), c = el("input"), sp = el("span", null, name); c.type = "checkbox"; c.checked = inp.checked; c.disabled = inp.disabled; if (sm) d.title = sm.textContent;
      c.onchange = () => { if (inp.checked !== c.checked) inp.click(); setTimeout(() => { c.checked = inp.checked; }, 50); }; inp.addEventListener("change", () => { c.checked = inp.checked; }); lab.append(c, el("i")); d.append(sp, lab); box.appendChild(d); } };
  mirror($("qEng"), [...document.querySelectorAll("#engSet .sw")]);
  mirror($("qOpt"), ["oPages", "oLoose", "oSmall", "oAuto", "oClean", "oMirror", "oCrop", "oAi", "oLib", "oSave", "oClip", "oCtx"].filter((id) => id !== "oAi" || AGC.on()).map((id) => $(id) && $(id).closest(".sw")).filter((r) => r && !r.hidden && !(r.closest("#deskOnly") && $("deskOnly").hidden)));
  const h = OPT.hist ? store.get("hist", []) : [], g = $("lastGrid"); g.textContent = ""; $("lastOff").hidden = !!OPT.hist; $("lastMsg").hidden = !OPT.hist || h.length > 0;
  for (const x of h.slice(0, 8)) { const d = el("div", "lt"), im = el("img"); im.src = x.thumb || ""; im.alt = ""; d.appendChild(im);
    d.appendChild(el("b", null, x.best ? fmtPx(x.best.w, x.best.h) : fmtPx(x.w, x.h))); d.appendChild(el("small", null, (x.best ? x.best.host + " · " : "nothing bigger · ") + new Date(x.at).toLocaleDateString()));
    d.title = x.best ? "Opens the page of the biggest copy that was found" : ""; d.onclick = () => { if (x.best) openUrl(x.best.page || x.best.url); };
    const rm = el("button", "x", "✕"); rm.type = "button"; rm.title = "Take it off the history"; rm.onclick = (e) => { e.stopPropagation(); store.set("hist", store.get("hist", []).filter((y) => y.at !== x.at)); drawStart(); drawHistory(); }; d.appendChild(rm);
    g.appendChild(d); }
}
/* The Library: the copies you kept. Each one is saved into your folder like Save does, and listed here with where it
   comes from. The list (with a small preview) stays on this device; folders are labels inside the app, the files stay
   where they were saved. */
const LIB_MAX = 400;
let LIB = store.get("lib", []), LIBF = store.get("libf", []), libSel = "", libFolder = "", libQ = "";
if (!Array.isArray(LIB)) LIB = []; if (!Array.isArray(LIBF)) LIBF = [];
const libSave = () => { try { store.set("lib", LIB); store.set("libf", LIBF); return true; } catch (e) { return false; } };
const inLib = (r) => LIB.some((x) => x.url === r.url);
function smallThumb(src) { return new Promise((res) => { const im = new Image(); im.onload = () => { try { res(shrink(im, 260).toDataURL("image/jpeg", 0.8)); } catch (e) { res(src); } }; im.onerror = () => res(src); im.src = src; }); }
async function keep(r, quiet) {
  if (inLib(r)) { if (!quiet) { show("lib"); libSel = LIB.find((x) => x.url === r.url).id; drawLib(); } return; }
  if (LIB.length >= LIB_MAX) throw new Error("The Library is full (" + LIB_MAX + " pictures). Remove some first.");
  if (!r.saved) await saveResult(r, true);
  if (!r.saved) return;
  const run = RUN, m = run ? metaOf(run, r) : null, src = run ? sourceOf(run) : null, base = IN && IN.name ? IN.name.replace(/\.[a-z0-9]{2,5}$/i, "") : "";
  const e = { id: "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), at: Date.now(), name: (base && !/^pasted$/i.test(base) ? base : r.host + " " + r.w + " × " + r.h).slice(0, 80), thumb: await smallThumb(r.thumb), w: r.w, h: r.h, bytes: r.bytes, type: r.type || "", host: r.host, url: r.url, page: r.page || "",
    t: (m && m.t) || 0, first: src ? { t: src.first.m.t, host: src.first.r.host, page: src.first.r.page || "" } : null, author: (src && src.author) || (m && m.author) || "", saved: r.saved, folder: libFolder && libFolder !== "*" ? libFolder : "", from: IN ? { w: IN.w, h: IN.h } : null };
  LIB.unshift(e);
  if (!libSave()) { LIB.shift(); throw new Error("Couldn't write the Library's list on this device."); }
  if (!quiet) toast("Kept in the Library."); drawResults();
}
function drawLib() {
  const T = window.tl || ((t, a, b) => t.replace("{1}", a).replace("{2}", b));
  // folders
  const fb = $("libFolders"); fb.textContent = "";
  const frow = (key, label, n, edit) => { const d = el("div", "lf" + (libFolder === key ? " on" : "")); d.appendChild(el("span", null, label)); const right = el("small");
    if (edit) { const rn = el("button", null, "✎"); rn.type = "button"; rn.title = "Rename this folder"; rn.onclick = (ev) => { ev.stopPropagation(); $("libNewRow").hidden = false; $("libNewName").value = key; $("libNewName").dataset.rename = key; $("libNewName").focus(); }; right.appendChild(rn);
      const rm = el("button", null, "✕"); rm.type = "button"; rm.title = "Remove this folder (its pictures stay in the Library)"; rm.onclick = (ev) => { ev.stopPropagation(); LIBF = LIBF.filter((f) => f !== key); LIB.forEach((x) => { if (x.folder === key) x.folder = ""; }); if (libFolder === key) libFolder = ""; libSave(); drawLib(); }; right.appendChild(rm); }
    right.appendChild(document.createTextNode(" " + n)); d.appendChild(right); d.onclick = () => { libFolder = key; drawLib(); }; fb.appendChild(d); };
  frow("", "All", LIB.length); for (const f of LIBF) frow(f, f, LIB.filter((x) => x.folder === f).length, true);
  if (LIBF.length) frow("*", "Not in a folder", LIB.filter((x) => !x.folder).length);
  $("libCount").textContent = LIB.length === 1 ? T("1 picture · {1}", fmtSize(LIB[0].bytes || 0)) : T("{1} pictures · {2}", LIB.length, fmtSize(LIB.reduce((t, x) => t + (x.bytes || 0), 0)));
  $("libOpenDir").hidden = !DESK;
  // the wall
  const q = libQ.trim().toLowerCase(), sort = $("libSort").value;
  let L = LIB.filter((x) => (libFolder === "" || (libFolder === "*" ? !x.folder : x.folder === libFolder)) && (!q || (x.name + " " + x.host + " " + (x.folder || "") + " " + (x.author || "")).toLowerCase().indexOf(q) >= 0));
  L = L.slice().sort(sort === "big" ? (a, b) => b.w * b.h - a.w * a.h : sort === "name" ? (a, b) => a.name.localeCompare(b.name) : sort === "site" ? (a, b) => a.host.localeCompare(b.host) || b.at - a.at : (a, b) => b.at - a.at);
  const g = $("libGrid"); g.textContent = ""; $("libMsg").hidden = L.length > 0;
  $("libMsg").textContent = LIB.length ? "Nothing matches." : "Nothing is kept yet. On a copy you like, press Keep in the Library: it is saved to your folder and listed here with where it comes from.";
  for (const x of L) { const d = el("div", "lt" + (x.id === libSel ? " sel" : "")), im = el("img"); im.src = x.thumb; im.alt = ""; im.loading = "lazy"; d.appendChild(im); d.appendChild(el("b", null, x.name));
    d.appendChild(el("small", null, fmtPx(x.w, x.h) + " · " + x.host)); d.onclick = () => { libSel = x.id; drawLib(); }; g.appendChild(d); }
  // the picture you clicked
  const x = LIB.find((y) => y.id === libSel), box = $("libDet"); box.textContent = "";
  if (!x) { box.appendChild(el("div", "empty", PHONE ? "Tap a picture to see where it comes from and what you can do with it." : "Click a picture to see where it comes from and what you can do with it.")); return; }
  const pv = el("img", "pv"); pv.src = x.thumb; pv.alt = ""; pv.onclick = () => look({ url: x.url, thumb: x.thumb }); box.appendChild(pv);
  box.appendChild(el("div", "nm", x.name));
  const sb = el("div", "srcbox"), row = (k, v, url) => { const d = el("div", "sr"); d.appendChild(el("span", null, k)); const b = el("b", null, v); if (url) { const o = el("button", "link", "Open"); o.type = "button"; o.onclick = () => openUrl(url); b.appendChild(o); } d.appendChild(b); sb.appendChild(d); };
  row("Size", fmtPx(x.w, x.h) + " · " + fmtSize(x.bytes) + (x.type ? " · " + x.type.toUpperCase() : ""));
  row("Source", x.host, x.page || x.url);
  row("Earliest post", x.first ? fmtDay(x.first.t) + " · " + x.first.host : "No page gave a date.", x.first && x.first.page);
  row("Likely author", x.author ? "“" + x.author + "”" : "No page named one.");
  if (x.from) row("Found from", "your " + fmtPx(x.from.w, x.from.h) + " copy · " + fmtDay(x.at));
  if (x.saved && x.saved.path) row("File", x.saved.path);
  box.appendChild(sb);
  const nr = el("div", "row"), ni = el("input"); ni.type = "text"; ni.value = x.name; ni.maxLength = 80; ni.title = "The picture's name in the Library"; const nb = el("button", "ghost small", "Rename"); nb.type = "button"; nb.onclick = () => { const v = ni.value.trim(); if (v) { x.name = v; libSave(); drawLib(); } }; ni.onkeydown = (ev) => { if (ev.key === "Enter") nb.click(); }; nr.append(ni, nb); box.appendChild(nr);
  if (LIBF.length) { const mr = el("div", "row"), sel = el("select"); for (const f of [""].concat(LIBF)) { const o = el("option", null, f || "Not in a folder"); o.value = f; sel.appendChild(o); } sel.value = x.folder || ""; sel.title = "Move to a folder"; sel.onchange = () => { x.folder = sel.value; libSave(); drawLib(); }; mr.appendChild(sel); box.appendChild(mr); }
  const acts = el("div", "acts"), bt = (t, cls, fn) => { const b = el("button", cls, t); b.type = "button"; b.onclick = fn; acts.appendChild(b); };
  if (x.saved && !x.saved.browser) { bt("Open", "", () => NATIVE.open(x.saved, "image/" + (x.type === "jpg" ? "jpeg" : x.type || "jpeg")));
    if (DESK) bt("Show in folder", "ghost", () => NATIVE.show(x.saved)); if (PHONE && x.saved.uri) bt("Share", "ghost", () => NATIVE.share(x.saved, "image/*")); }
  bt("Open the source page", "ghost", () => openUrl(x.page || x.url));
  bt("Look for a bigger one", "ghost", guard(async () => { show("find"); await setInputFromLink(x.url); }));
  bt("Remove", "ghost", () => { LIB = LIB.filter((y) => y.id !== x.id); libSel = ""; libSave(); drawLib(); toast("Taken off the Library. The file stays in your folder."); });
  box.appendChild(acts);
}
$("libQ").oninput = () => { libQ = $("libQ").value; drawLib(); };
$("libSort").value = store.get("libSort", "new"); $("libSort").onchange = () => { store.set("libSort", $("libSort").value); drawLib(); };
$("libOpenDir").onclick = () => NATIVE.folder();
$("libNew").onclick = () => { $("libNewRow").hidden = false; $("libNewName").value = ""; delete $("libNewName").dataset.rename; $("libNewName").focus(); };
$("libNewOk").onclick = () => { const i = $("libNewName"), v = i.value.trim().slice(0, 40), old = i.dataset.rename; if (!v || v === "*") return;
  if (old) { if (v !== old && LIBF.indexOf(v) < 0) { LIBF = LIBF.map((f) => (f === old ? v : f)); LIB.forEach((x) => { if (x.folder === old) x.folder = v; }); if (libFolder === old) libFolder = v; } }
  else if (LIBF.indexOf(v) < 0) LIBF.push(v);
  delete i.dataset.rename; $("libNewRow").hidden = true; libSave(); drawLib(); };
$("libNewName").onkeydown = (e) => { if (e.key === "Enter") $("libNewOk").click(); if (e.key === "Escape") $("libNewRow").hidden = true; };
/* A picture handed over by Windows (the right-click menu entry, or a picture dropped on the app's file). */
async function takeHanded() {
  if (!DESK || !window.native.handedFiles) return;
  const L = await window.native.handedFiles(); if (!L || !L.length) return;
  const fs = L.map((x) => new File([Uint8Array.from(atob(x.data), (c) => c.charCodeAt(0))], x.name, { type: x.type }));
  show("find"); await qAdd(fs);
}
/* "Offer a search when I copy a picture" (off until switched on): the clipboard is looked at only when the app comes to
   the front with no picture loaded; a picture there shows one line with two buttons. Nothing is searched by itself, and
   "Not now" keeps quiet about that picture. */
let clipSeen = "";
async function clipCheck() {
  const box = $("clipOffer");
  if (!DESK || !OPT.clip || IN || $("tab-find").hidden) { box.hidden = true; return; }
  let c = null; try { c = await window.native.clip(); } catch (e) {}
  if (!c || !c.image) { box.hidden = true; return; }
  const sig = c.image.length + ":" + c.image.slice(-80); if (sig === clipSeen) { box.hidden = true; return; }
  const im = $("clipImg"); im.onload = () => { $("clipSize").textContent = fmtPx(im.naturalWidth, im.naturalHeight); }; im.src = c.image; box.hidden = false;
  $("clipGo").onclick = guard(async () => { clipSeen = sig; box.hidden = true; await setInput(await (await fetch(c.image)).blob(), { name: "pasted.png" }); });
  $("clipNo").onclick = () => { clipSeen = sig; box.hidden = true; };
}
addEventListener("focus", () => { clipCheck(); });
$("oClip").checked = !!OPT.clip; $("oClip").onchange = () => { OPT.clip = $("oClip").checked; saveOpt(); clipCheck(); };
$("deskOnly").hidden = !DESK;
(async function () {
  if (!DESK || !window.native.ctxMenu) { $("ctxRow").hidden = true; return; }
  let st = { win: false }; try { st = await window.native.ctxMenu(); } catch (e) {}
  if (!st.win) { $("ctxRow").hidden = true; return; }
  $("oCtx").checked = !!st.on;
  $("oCtx").onchange = guard(async () => {
    const want = $("oCtx").checked;
    if (want && !(await ask("This adds \"Find the biggest with aGoldenFinder\" to the menu you get when you right-click a picture file. To do that it writes one entry to your own user's part of the Windows registry, with Windows' own reg.exe. Switching it off removes it. Add it?", "Add it", "Cancel"))) { $("oCtx").checked = false; $("oCtx").dispatchEvent(new Event("change-shown")); drawStart(); return; }
    const r = await window.native.ctxMenu(want); $("oCtx").checked = !!r.on; drawStart();
    toast(want ? (r.on ? "Added to the right-click menu of pictures." : "Windows refused the registry entry: nothing was added.") : "Removed from the right-click menu.", want && !r.on, 6000);
  });
  drawStart();
})();
if (DESK && window.native.onOpenFile) window.native.onOpenFile(() => guard(takeHanded)());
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
function show(tab) { for (const b of $("tabs").children) b.classList.toggle("on", b.dataset.tab === tab); for (const t of ["find", "lib", "hist", "set"]) $("tab-" + t).hidden = t !== tab; if (tab === "hist") drawHistory(); if (tab === "lib") drawLib(); }
$("tabs").onclick = (e) => { const b = e.target.closest("button[data-tab]"); if (b) show(b.dataset.tab); };
$("bPick").onclick = () => $("pick").click();
$("pick").onchange = guard(async () => { const fs = [...$("pick").files]; $("pick").value = ""; if (fs.length) await qAdd(fs); });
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
  const u0 = e.dataTransfer.getData("text/uri-list") || e.dataTransfer.getData("text/plain");      // read now: after a wait the drop's data is gone
  const fs = (await droppedFiles(e.dataTransfer)).filter((x) => (x.type || "").startsWith("image/") || /\.(jpe?g|png|webp|gif|avif|bmp)$/i.test(x.name));
  if (fs.length) return qAdd(fs);
  if (u0) return setInputFromLink(u0);
}));
$("bGo").onclick = guard(async () => startSearch());
$("bStop").onclick = () => { stopSearch(); drawInput(); };
$("bNew").onclick = () => { stopSearch(); Q = []; QC = null; IN = null; RUN = null; if (DESK) window.native.engineClose(); drawInput(); drawResultsNow(); $("link").value = ""; };
$("oMirror").checked = !!OPT.mirror; $("oMirror").onchange = () => { OPT.mirror = $("oMirror").checked; saveOpt(); };
$("oCrop").checked = !!OPT.crop; $("oCrop").onchange = () => { OPT.crop = $("oCrop").checked; saveOpt(); };
drawHidden();
$("histClear").onclick = () => { store.set("hist", []); drawHistory(); };
$("lastOn").onclick = () => { show("set"); $("oHist").scrollIntoView({ block: "center" }); };
$("srcImg").onclick = () => { if (IN) look({ url: IN.blobUrl, thumb: IN.thumb }); };
if (!/Android/i.test(navigator.userAgent)) document.body.classList.add("fnD");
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
  drawHistory(); drawStart();
};
$("saveHint").textContent = DESK ? "Into the folder in Settings → Where files are saved." : "Into Download/aGoldenFinder.";
// the real folder (Settings → Where files are saved), once the app says it
if (DESK && window.trayOpt) window.trayOpt({ __x: "folder", v: "get" }).then((r) => { if (r && r.dir) $("saveHint").textContent = "Into " + r.dir + " (or another folder: Settings → Where files are saved)."; }, () => {});
/* Settings → AI/Internet: who answers ✨, and the Internet switch (the same card in every app) */
AGC.mount($("agcBox"));
AGC.aiUses(["✨ AI's guess: the AI says what your picture is and where it comes from, and its words are searched too"]);
AGC.netUses(["Every search: your picture goes to the search engines you switched on", "Downloading the copies and the pages they sit on, to compare them with yours", "A picture given as a link", "Looking for a bigger copy from the Library"]);
window.addEventListener("agclaude-change", () => { try { drawStart(); } catch (e) {} });
for (const [id, k] of [["oPages", "pages"], ["oLoose", "loose"], ["oSmall", "small"], ["oAuto", "auto"], ["oClean", "clean"], ["oLib", "lib"], ["oSave", "save"], ["oAi", "ai"]]) { $(id).checked = !!OPT[k]; $(id).onchange = () => { OPT[k] = $(id).checked; saveOpt(); if (k === "clean" && RUN) drawResultsNow(); if (k === "lib") { oneSave(); drawStart(); } }; }
// keeping the best in the Library saves it into the folder too: then the switch above is on and can't say something else (owner 12-25: nothing twice)
function oneSave() { $("oSave").checked = !!(OPT.lib || OPT.save); $("oSave").disabled = !!OPT.lib; }
oneSave();
(function () {
  const box = $("engSet");
  for (const e of ENGINES) {
    const row = el("div", "sw"), t = el("div", "t", e.name); t.appendChild(el("small", null, e.hint)); row.appendChild(t);
    const lab = el("label", "tg"), inp = el("input"); inp.type = "checkbox"; inp.checked = !!OPT.eng[e.id]; inp.onchange = () => { OPT.eng[e.id] = inp.checked; saveOpt(); }; lab.appendChild(inp); lab.appendChild(el("i")); row.appendChild(lab); box.appendChild(row);
  }
  const d = $("depth"), paint = () => { d.textContent = ""; for (const k of Object.keys(DEPTH)) { const b = el("button", OPT.depth === k ? "on" : "", DEPTH[k].label); b.type = "button"; b.onclick = () => { OPT.depth = k; saveOpt(); paint(); }; d.appendChild(b); } const L = DEPTH[OPT.depth] || DEPTH.normal; $("depthHint").textContent = "Checks up to " + L.imgs + " pictures and opens up to " + L.pages + " pages. Deeper takes longer."; };
  paint();
})();
window.__agBack = () => { if (!$("cmpO").hidden) { $("cmpX").click(); return true; } if (!$("look").hidden) { $("look").click(); return true; } return false; };
window.__sharedText = (t) => { show("find"); guard(() => setInputFromLink(t))(); };
(async function () {
  initUpdates();
  const shared = guard(async () => { const fs = await takeSharedFiles(); const f = fs.find((x) => (x.type || "").startsWith("image/")); if (f) { show("find"); await setInput(f, { name: f.name }); } });
  window.__sharedArrived = shared; shared();
  drawHistory(); drawStart(); guard(takeHanded)(); clipCheck();
  if (PHONE) { $("dropT").textContent = "Give it a picture"; $("how1").textContent = "Choose it, paste it, or paste a link to it or to its post."; drawLib(); const mark = () => { if (window.agPhone && agPhone.on) { $("dropI").innerHTML = agPhone.icon("find"); $("dropI").style.color = "var(--dim)"; } }; mark(); addEventListener("agphone", mark); }

})();
