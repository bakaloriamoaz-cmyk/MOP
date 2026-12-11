const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("moPlayer", {
  onOpenFiles: (cb) => ipcRenderer.on("open-files", (_e, urls) => cb(urls)),
  minimize: () => ipcRenderer.send("minimize"),
  restore: () => ipcRenderer.send("restore"),
  setAlwaysOnTop: (val) => ipcRenderer.send("set-always-on-top", val)
});
