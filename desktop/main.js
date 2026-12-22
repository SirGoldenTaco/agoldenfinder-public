// this app's own portable/AppImage settings: kept (checked) in self.js, removed from the environment so nothing it
// starts (apps it opens, tools, games) takes this app's file for its own
require("./self").clean();
const { app, BrowserWindow, ipcMain, net, shell, nativeImage } = require("electron");
require("electron").app.on("session-created", (s) => { try { s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); } catch (e) {} });   // no spelling dictionary downloaded from Google when the app opens
require("./home").setup();      // everything in C:\Users\<you>\aGolden\<app> (Settings, Files, bin), wherever the .exe is; the old settings folder is moved there once
require("./backup").setup();      // Backup: the save icon next to Settings (kit backup.js)
const clipboard = require("./clip");      // the clipboard the same way on every Electron version (await it)

// Ctrl + / Ctrl - / Ctrl 0 change the text size (each aGolden page handles it), instead of Electron's own zoom
app.on("web-contents-created", (_e, wc) => {
  wc.on("before-input-event", (e, i) => {
    if (i.type === "keyDown" && (i.control || i.meta) && !i.alt && ["+", "=", "-", "_", "0"].includes(i.key)) {
      e.preventDefault();
      wc.executeJavaScript(`window.agTextSize && agTextSize.key(${JSON.stringify(i.key)})`).catch(() => {});
    }
  });
});

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const APP = "aGoldenFinder";
const RELEASES = "https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest";
const EXE_NAME = process.platform === "linux" ? "aGoldenFinder.AppImage" : "aGoldenFinder.exe";          // the file to download from a release

let exeAssetUrl = null;
let win = null;

/* A picture handed to the app when it starts ("Find the biggest with aGoldenFinder" in Windows' right-click menu, or a
   picture dropped on the app's file): its path is kept here and the page asks for it. Only a picture file that really
   exists counts, and the page can only read the paths handed over this way. */
const PIC = /\.(jpe?g|png|webp|gif|avif|bmp)$/i;
const picArg = (argv) => (argv || []).slice(1).find((a) => typeof a === "string" && !a.startsWith("-") && PIC.test(a) && (() => { try { return fs.statSync(a).isFile(); } catch { return false; } })()) || "";
const handed = [], allowed = new Set();
function hand(p) { if (!p) return; allowed.add(p); handed.push(p); if (win && !win.isDestroyed()) win.webContents.send("open-file"); }
const firstPic = picArg(process.argv);
if (!require("./single").claim(app, "aGoldenFinder", { quiet: !!firstPic })) return;      // one copy at a time: a second one offers to show or force-close the open one (with a picture to hand over it just hands it over and leaves)
hand(firstPic);
app.on("second-instance", (_e, argv) => { hand(picArg(argv)); if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); } });      // also brings it back from the tray
ipcMain.handle("handed-files", () => handed.splice(0).map((p) => { try { const st = fs.statSync(p); if (!allowed.has(p) || st.size > 80e6) return null; const ext = path.extname(p).slice(1).toLowerCase().replace("jpg", "jpeg"); return { name: path.basename(p), type: "image/" + ext, data: fs.readFileSync(p).toString("base64") }; } catch { return null; } }).filter(Boolean));

/* "Find the biggest with aGoldenFinder" in the right-click menu of pictures (Windows; off until you switch it on in
   Settings, after a pop-up that says what it does). It is one entry in your own user's part of the registry
   (HKCU\Software\Classes\SystemFileAssociations\image\shell\aGoldenFinder), written and removed with Windows' own
   reg.exe; nothing else is touched. Uninstalling the app from Settings removes it too. */
const CTX_KEY = "HKCU\\Software\\Classes\\SystemFileAssociations\\image\\shell\\aGoldenFinder";
const exeFile = () => { try { return require("./self").file() || process.execPath; } catch { return process.execPath; } };
const reg = (args) => new Promise((res) => { if (process.platform !== "win32") return res({ ok: false, out: "" }); try { require("child_process").execFile("reg.exe", args, { windowsHide: true }, (err, out) => res({ ok: !err, out: String(out || "") })); } catch { res({ ok: false, out: "" }); } });
async function ctxState() { const r = await reg(["query", CTX_KEY + "\\command", "/ve"]); return { on: r.ok, here: r.ok && r.out.toLowerCase().includes(exeFile().toLowerCase()) }; }
async function ctxSet(on) {
  if (process.platform !== "win32") return { ok: false, on: false };
  if (!on) { await reg(["delete", CTX_KEY, "/f"]); return { ok: true, on: false }; }
  const exe = exeFile();
  const a = await reg(["add", CTX_KEY, "/ve", "/d", "Find the biggest with aGoldenFinder", "/f"]), b = await reg(["add", CTX_KEY, "/v", "Icon", "/d", exe, "/f"]), c = await reg(["add", CTX_KEY + "\\command", "/ve", "/d", '"' + exe + '" "%1"', "/f"]);
  return { ok: a.ok && b.ok && c.ok, on: a.ok && c.ok };
}
ipcMain.handle("ctx-menu", async (_e, v) => { if (process.platform !== "win32") return { ok: false, on: false, win: false }; if (v === true || v === false) { const r = await ctxSet(v); return Object.assign({ win: true }, r); } const s = await ctxState(); return { ok: true, on: s.on, win: true }; });
// the app's file was moved (its folder changed): the menu entry follows it
app.whenReady().then(async () => { try { const s = await ctxState(); if (s.on && !s.here) await ctxSet(true); } catch {} });
try { require("./danger").onGone(() => { try { require("child_process").execFileSync("reg.exe", ["delete", CTX_KEY, "/f"], { windowsHide: true, stdio: "ignore" }); } catch {} }); } catch {}

function createWindow() {
  win = new BrowserWindow({
    width: 1280, height: 960, minWidth: 380, minHeight: 500, title: APP, autoHideMenuBar: true, backgroundColor: "#14161a",
    icon: path.join(__dirname, "icon.png"),
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); return { action: "deny" }; });
  // The app never leaves its own page: a dropped file or a link must not replace it
  win.webContents.on("will-navigate", (e, url) => { if (String(url).split("#")[0] === String(win.webContents.getURL()).split("#")[0]) return;      // the page reloading itself (a new language): allowed
    e.preventDefault();
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
  });
  win.loadFile(path.join(__dirname, "web", "index.html"));
  win.on("closed", () => { for (const w of engines.values()) if (!w.isDestroyed()) { w.__kill = true; w.destroy(); } engines.clear(); });
  require("./tray").attach(win, { name: "aGoldenFinder", ui: {"row": "sw", "spots": [["#winCard", "append"]]} });   // the "Minimize to the system tray" switch
}

ipcMain.handle("app-version", () => app.getVersion());

/* ---- grab: fetch a web address for the page (candidate pictures and the pages that hold them), with a size cap.
   Never this PC or the home network: only public http(s) addresses. */
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";
// (12-17 sweep) the name is looked up and every address checked, and redirects are followed by hand, each hop checked (netguard.js)
const netguard = require("./netguard");
const publicUrl = netguard.urlShape;
ipcMain.handle("grab", async (_e, url, opts) => {
  opts = opts || {};
  if (!publicUrl(url)) return { ok: false, error: "bad-url" };
  const max = Math.min(Number(opts.max) || 30e6, 80e6);
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), Math.min(Number(opts.timeout) || 20000, 60000));
  try {
    const headers = { "User-Agent": UA, Accept: opts.accept || "image/avif,image/webp,image/apng,image/*,*/*;q=0.8", "Accept-Language": "en-US,en;q=0.9" };
    if (opts.referer && publicUrl(opts.referer)) headers.Referer = opts.referer;
    const got0 = await netguard.safeFetch(url, { headers, signal: ctl.signal, credentials: "omit" });
    if (got0.error) return { ok: false, error: got0.error === "bad-url" ? "bad-url" : "network" };
    const res = got0.res; url = got0.url;
    const type = (res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    if (!res.ok) return { ok: false, status: res.status, type, url };
    const len = Number(res.headers.get("content-length")) || 0;
    if (len > max && !opts.cut) return { ok: false, error: "too-big", status: res.status, type, url, size: len };
    const reader = res.body.getReader(), parts = []; let got = 0, cut = false;
    for (;;) { const { done, value } = await reader.read(); if (done) break; got += value.length; parts.push(Buffer.from(value)); if (got > max) { cut = true; try { await reader.cancel(); } catch {} break; } }
    if (cut && !opts.cut) return { ok: false, error: "too-big", status: res.status, type, url, size: got };
    return { ok: true, status: res.status, type, url, data: Buffer.concat(parts) };
  } catch (e) { return { ok: false, error: ctl.signal.aborted ? "timeout" : "network" }; }
  finally { clearTimeout(timer); }
});

/* ---- search engines: each one opens in its own hidden browser window (a real browser, so the engine sees a normal
   visit), the picture is handed to it the way its own page would, and every web address on the results page is
   collected. The page then checks which of those really are the same picture. "Open" shows that window, to answer
   an "are you a robot" check or to look at the results yourself. */
const engines = new Map();                    // id -> BrowserWindow
function engineWin(id) {
  let w = engines.get(id);
  if (w && !w.isDestroyed()) return w;
  w = new BrowserWindow({ show: false, width: 1300, height: 950, title: APP + " · " + id, autoHideMenuBar: true, backgroundColor: "#ffffff", icon: path.join(__dirname, "icon.png"),
    webPreferences: { partition: "engines", contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false } });
  w.webContents.setUserAgent(UA);
  w.webContents.setAudioMuted(true);
  w.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:\/\//.test(url)) w.loadURL(url).catch(() => {}); return { action: "deny" }; });   // results that open a new tab stay in this window
  w.on("close", (e) => { if (!quitting && !w.__kill) { e.preventDefault(); w.hide(); } });      // closing it only hides it: the search may still be reading it
  engines.set(id, w);
  return w;
}
let quitting = false;
app.on("before-quit", () => { quitting = true; });
// what is read off a results page (web/harvest.js) and how a picture is handed to an engine (web/post.js): the same two files the Android app uses
const HARVEST = fs.readFileSync(path.join(__dirname, "web", "harvest.js"), "utf8");
const POST = fs.readFileSync(path.join(__dirname, "web", "post.js"), "utf8").trim();
const BLOCK = /captcha|are you a robot|not a robot|unusual traffic|verify you are human|checking your browser|just a moment|access denied|too many requests/i;
ipcMain.handle("engine-search", async (_e, id, job) => {
  id = String(id).replace(/[^a-z0-9]/gi, ""); job = job || {};
  const w = engineWin(id), wc = w.webContents;
  const wait = Math.min(Number(job.wait) || 16000, 60000);
  // the answer the engine's page came with: an error (4xx or 5xx) is reported as such, never as "nothing found"
  let status = 0, failed = "";
  const onNav = (_ev, _url, code) => { if (code) status = code; };
  const onFail = (_ev, code, desc, _url, main) => { if (main && code !== -3) failed = desc || String(code); };
  wc.on("did-navigate", onNav); wc.on("did-fail-load", onFail);
  try {
    if (job.url) { if (!(await netguard.publicUrlChecked(job.url))) return { ok: false, error: "bad-url" }; await wc.loadURL(job.url).catch(() => {}); }
    else if (job.post && (await netguard.publicUrlChecked(job.post.action))) {
      await wc.loadURL("about:blank").catch(() => {});
      const P = job.post;
      await wc.executeJavaScript(POST + "(" + JSON.stringify({ action: P.action, fields: P.fields || {}, fileField: P.fileField || "", name: P.name || "image.jpg", mime: P.mime || "image/jpeg", b64: String(P.b64 || "") }) + ")", true).catch(() => {});
    } else return { ok: false, error: "bad-job" };
    // read the page a few times while it fills in (results load after the page itself), scrolling down to wake lazy lists
    const t0 = Date.now(); let last = null, same = 0;
    for (;;) {
      await new Promise((r) => setTimeout(r, 1500));
      if (w.isDestroyed()) return { ok: false, error: "closed" };
      let h = null; try { h = await wc.executeJavaScript(HARVEST, true); } catch { h = null; }
      if (h && /^https?:/.test(h.href)) {
        if (last && h.urls.length === last.urls.length && h.href === last.href && !wc.isLoading()) same++; else same = 0;
        last = h;
        try { await wc.executeJavaScript("window.scrollTo(0, document.documentElement.scrollHeight)", true); } catch {}
        if (same >= 2 && Date.now() - t0 > 5000) break;
      }
      if (Date.now() - t0 > wait) break;
    }
    if (!last) return { ok: false, error: failed || "no-page" };
    const blocked = BLOCK.test(last.title) || /captcha|\/sorry\/|consent\./i.test(last.href) || (last.urls.length < 25 && BLOCK.test(last.text));
    return { ok: true, href: last.href, title: last.title, urls: last.urls, blocked, status };
  } catch (e) { return { ok: false, error: String(e.message || e) }; }
  finally { wc.removeListener("did-navigate", onNav); wc.removeListener("did-fail-load", onFail); }
});
ipcMain.handle("engine-show", (_e, id) => { const w = engines.get(String(id)); if (w && !w.isDestroyed()) { w.show(); w.focus(); return true; } return false; });
ipcMain.handle("engine-close", (_e, id) => { for (const [k, w] of engines) if (id == null || k === String(id)) { if (!w.isDestroyed()) { w.__kill = true; w.destroy(); } engines.delete(k); } return true; });
ipcMain.handle("open-url", (_e, u) => { if (publicUrl(u)) shell.openExternal(u); });
ipcMain.handle("clip", async () => { try { const im = await clipboard.readImage(); if (im && !im.isEmpty()) return { image: im.toDataURL() }; return { text: (await clipboard.readText()) || "" }; } catch { return {}; } });

/* ---- saving and copying the picture the page made */
ipcMain.handle("save-data", async (_e, dataUrl, name) => {
  try {
    const m = /^data:([\w/+.-]+);base64,(.+)$/s.exec(String(dataUrl || ""));
    if (!m) return { ok: false, error: "Bad picture" };
    const dir = saveDir(); fs.mkdirSync(dir, { recursive: true });
    const target = freeName(dir, name);
    fs.writeFileSync(target, Buffer.from(m[2], "base64"));
    return { ok: true, path: target, name: path.basename(target) };
  } catch (e) { return { ok: false, error: String(e.message || e) }; }
});
ipcMain.handle("copy-image", async (_e, dataUrl) => { try { await clipboard.writeImage(nativeImage.createFromDataURL(String(dataUrl))); return true; } catch { return false; } });
ipcMain.handle("copy-text", (_e, t) => { try { clipboard.writeText(String(t)); return true; } catch { return false; } });

/* ---- saving results: Downloads\<App>\name (never over an existing file) */
// Downloads\<App> unless you chose another folder (Settings → Where files are saved; the files already there can move with it)
const saveDir = require("./savedir").setup(() => path.join(app.getPath("downloads"), APP));
function freeName(dir, name) {
  name = String(name || "file").replace(/[\\/:*?"<>|\x00-\x1f]/g, "_").slice(-180) || "file";
  const m = /^(.*?)((?:\.tar)?\.[^.]+)?$/.exec(name);
  let n = name, i = 2;
  while (fs.existsSync(path.join(dir, n))) n = m[1] + " (" + i++ + ")" + (m[2] || "");
  return path.join(dir, n);
}
ipcMain.handle("save-url", async (e, id, url, name) => {
  if (typeof url !== "string" || !/^https?:\/\//.test(url)) return { ok: false, error: "Bad link" };
  const dir = saveDir(); fs.mkdirSync(dir, { recursive: true });
  const target = freeName(dir, name), part = target + ".part";
  try {
    const res = await net.fetch(url);
    if (!res.ok) { let msg = "The server answered " + res.status + "."; try { msg = (await res.json()).error || msg; } catch {} return { ok: false, error: msg }; }
    const total = Number(res.headers.get("content-length")) || 0;
    const out = fs.createWriteStream(part);
    const reader = res.body.getReader();
    let done = 0, last = -1;
    for (;;) {
      const { done: end, value } = await reader.read();
      if (end) break;
      if (!out.write(Buffer.from(value))) await new Promise((r) => out.once("drain", r));
      done += value.length;
      if (total) { const pct = Math.floor((done * 100) / total); if (pct !== last) { last = pct; e.sender.send("save-progress", id, pct); } }
    }
    await new Promise((r, j) => out.end((err) => (err ? j(err) : r())));
    fs.renameSync(part, target);
    return { ok: true, path: target };
  } catch (err) {
    try { fs.unlinkSync(part); } catch {}
    return { ok: false, error: "Couldn't download it (" + (err.message || err) + ")." };
  }
});
// (12-17 sweep) only files inside the save folder: "starts with" let "..\\" past, so the path is resolved and compared
function insideDir(dir, p) {
  if (typeof p !== "string" || !p || p.includes("\0") || !dir) return false;
  const win = process.platform === "win32", fix = (x) => (win ? path.resolve(x).toLowerCase() : path.resolve(x));
  const rel = path.relative(fix(dir), fix(p));
  return rel === "" || (rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel));
}
ipcMain.handle("open-path", (_e, p) => (insideDir(saveDir(), p) ? shell.openPath(path.resolve(p)) : null));
ipcMain.handle("show-path", (_e, p) => { if (insideDir(saveDir(), p)) shell.showItemInFolder(path.resolve(p)); });
ipcMain.handle("open-folder", () => { fs.mkdirSync(saveDir(), { recursive: true }); return shell.openPath(saveDir()); });

/* ---- updates from the GitHub release */
const parts = (v) => String(v).replace(/^v/, "").split(".").map((x) => parseInt(x, 10) || 0);
function newer(a, b) { const x = parts(a), y = parts(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; }
ipcMain.handle("update-check", async () => {
  const current = app.getVersion(), page = RELEASES;
  // the newest version from where the release page's address points (not counted against GitHub's hourly limit)
  try {
    const res = await fetch(page, { redirect: "manual", headers: { "User-Agent": APP } });
    if (res.status === 429) return { ok: false, error: "rate-limit", reset: Math.floor(Date.now() / 1000) + (Number(res.headers.get("retry-after")) || 3600), current };
    const loc = res.headers.get("location") || "", v = /\/releases\/tag\/v?([^/?#]+)$/.exec(loc);
    if (!v) return { ok: false, error: res.status === 404 || /\/releases\/?$/.test(loc) ? "http-404" : "http-" + res.status, current };
    const latest = v[1];
    exeAssetUrl = page.replace(/\/releases\/latest$/, "/releases/download/v" + latest + "/" + EXE_NAME);          // the plain download link (not counted either)
    return { ok: true, current, latest, available: newer(latest, current) };
  } catch { return { ok: false, error: "network", current }; }
});
ipcMain.handle("update-install", async (e) => {
  const target = require("./self").file();
  if (!target) return { ok: false, error: "not-portable" };
  if (!exeAssetUrl) return { ok: false, error: "no-asset" };
  try {
    let res = await fetch(exeAssetUrl, { headers: { "User-Agent": APP }, redirect: "manual" });          // the plain download link: no key, not counted
    if (res.status >= 300 && res.status < 400) res = await fetch(res.headers.get("location"));
    if (!res.ok) return { ok: false, error: "http-" + res.status };
    const total = Number(res.headers.get("content-length")) || 0;
    const tmp = path.join(os.tmpdir(), APP + "-update.exe");
    const out = fs.createWriteStream(tmp);
    const reader = res.body.getReader();
    let done = 0, last = -1;
    for (;;) {
      const { done: end, value } = await reader.read();
      if (end) break;
      out.write(Buffer.from(value)); done += value.length;
      if (total) { const pct = Math.floor((done * 100) / total); if (pct !== last) { last = pct; e.sender.send("update-progress", pct); } }
    }
    await new Promise((r, j) => out.end((err) => (err ? j(err) : r())));
    // the whole program or nothing (12-17 sweep): a dropped connection must never copy a cut-off file over the app
    { let sz = -1, mz = ""; try { sz = fs.statSync(tmp).size; const fd = fs.openSync(tmp, "r"), b = Buffer.alloc(2); fs.readSync(fd, b, 0, 2, 0); fs.closeSync(fd); mz = b.toString("latin1"); } catch {}
      if (sz <= 0 || (total && sz !== total) || mz !== (process.platform === "linux" ? "\x7fE" : "MZ")) { try { fs.rmSync(tmp, { force: true }); } catch {} return { ok: false, error: "incomplete" }; } }
    if (/[%^&|<>!"]/.test(target) || /[%^&|<>!"]/.test(os.tmpdir())) return { ok: false, error: "odd-path" };      // these break the update script
    if (process.platform === "linux") {           // a new file next to the AppImage, renamed over it, then started
      const next = target + ".new"; fs.copyFileSync(tmp, next); fs.chmodSync(next, 0o755); fs.renameSync(next, target); try { fs.unlinkSync(tmp); } catch {}
      spawn(target, [], { detached: true, stdio: "ignore" }).unref(); setTimeout(() => app.quit(), 300); return { ok: true };
    }
    const script = path.join(os.tmpdir(), APP + "-update.cmd");
    fs.writeFileSync(script, ["@echo off", "set tries=0", ":wait", "timeout /t 1 /nobreak >nul",
      `copy /y "${tmp}" "${target}" >nul 2>&1 && goto run`, "set /a tries+=1", "if %tries% lss 60 goto wait", "exit /b 1",
      ":run", `start "" "${target}"`, `del "${tmp}"`, 'del "%~f0"'].join("\r\n"));
    spawn("cmd.exe", ["/c", script], { detached: true, stdio: "ignore", windowsHide: true }).unref();
    setTimeout(() => app.quit(), 300);
    return { ok: true };
  } catch { return { ok: false, error: "network" }; }
});

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
