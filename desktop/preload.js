const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("native", {
  version: () => ipcRenderer.invoke("app-version"),
  checkUpdate: () => ipcRenderer.invoke("update-check"),
  installUpdate: () => ipcRenderer.invoke("update-install"),
  onUpdateProgress: (cb) => ipcRenderer.on("update-progress", (_e, pct) => cb(pct)),
  saveUrl: (id, url, name) => ipcRenderer.invoke("save-url", id, url, name),
  onSaveProgress: (cb) => { const f = (_e, id, pct) => cb(id, pct); ipcRenderer.on("save-progress", f); return () => ipcRenderer.removeListener("save-progress", f); },
  saveData: (dataUrl, name) => ipcRenderer.invoke("save-data", dataUrl, name),
  copyImage: (dataUrl) => ipcRenderer.invoke("copy-image", dataUrl),
  copyText: (t) => ipcRenderer.invoke("copy-text", t),
  openPath: (p) => ipcRenderer.invoke("open-path", p),
  showPath: (p) => ipcRenderer.invoke("show-path", p),
  openFolder: () => ipcRenderer.invoke("open-folder"),
  grab: (url, opts) => ipcRenderer.invoke("grab", url, opts),
  engineSearch: (id, job) => ipcRenderer.invoke("engine-search", id, job),
  engineShow: (id) => ipcRenderer.invoke("engine-show", id),
  engineClose: (id) => ipcRenderer.invoke("engine-close", id),
  openUrl: (u) => ipcRenderer.invoke("open-url", u),
  clip: () => ipcRenderer.invoke("clip"),
});
contextBridge.exposeInMainWorld("trayOpt", (v) => ipcRenderer.invoke("tray-opt", v));
contextBridge.exposeInMainWorld("agVault", { get: (k) => ipcRenderer.sendSync("ag-vault", "get", String(k)), set: (k, v) => ipcRenderer.sendSync("ag-vault", "set", String(k), v == null ? "" : String(v)), safe: () => ipcRenderer.sendSync("ag-vault", "safe") });      // secrets, kept encrypted (home.js)
