const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("moPlayer", {
  onOpenFiles: (cb) => ipcRenderer.on("open-files", (_e, urls) => cb(urls)),
  minimize: () => ipcRenderer.send("minimize"),
  restore: () => ipcRenderer.send("restore"),
  listFolder: (dir) => ipcRenderer.invoke("list-media-folder", dir),
  setAlwaysOnTop: (val) => ipcRenderer.send("set-always-on-top", val)
});
