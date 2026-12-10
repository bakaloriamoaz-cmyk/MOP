const { app, BrowserWindow, Menu, shell, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

let mainWindow;
const INDEX = path.join(__dirname, "dist", "index.html");

const MEDIA_EXT = new Set([
  ".mp4",".m4v",".mkv",".webm",".mov",".avi",".ogv",".wmv",".flv",".ts",
  ".mpg",".mpeg",".3gp",".mp3",".flac",".wav",".ogg",".oga",".m4a",
  ".aac",".opus",".wma",".weba"
]);

function isMedia(p) { return MEDIA_EXT.has(path.extname(p).toLowerCase()); }
function getFileArgs(argv) { return argv.filter(a => !a.startsWith("-") && fs.existsSync(a) && isMedia(a)); }
function fileURL(p) { return "file:///" + p.replace(/\\/g, "/").replace(/#/g, "%23"); }

function createWindow(filesToOpen) {
  mainWindow = new BrowserWindow({
    width: 1180, height: 720, minWidth: 560, minHeight: 360,
    title: "MO-PLAYER", backgroundColor: "#05070a", show: false,
    icon: path.join(__dirname, "resources", "icon.ico"),
    titleBarStyle: "hidden",
    titleBarOverlay: { color: "#0d0f14", symbolColor: "#00d2ff", height: 40 },
    webPreferences: {
      contextIsolation: true,
      webSecurity: false,
      autoplayPolicy: "no-user-gesture-required",
      preload: path.join(__dirname, "preload.cjs")
    }
  });

  Menu.setApplicationMenu(null);
  mainWindow.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: "deny" }; });
  mainWindow.once("ready-to-show", () => mainWindow.show());

  if (filesToOpen.length) {
    const q = filesToOpen.map(f => "f=" + encodeURIComponent(fileURL(f))).join("&");
    mainWindow.loadURL(`file://${INDEX}?${q}`);
  } else {
    mainWindow.loadFile(INDEX);
  }

  mainWindow.on("closed", () => { mainWindow = null; });
}

ipcMain.on("minimize", () => { if (mainWindow) mainWindow.minimize(); });
ipcMain.on("set-always-on-top", (event, val) => {
  if (mainWindow) {
    mainWindow.setAlwaysOnTop(val, 'screen-saver');
  }
});

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) { app.quit(); } else {
  app.on("second-instance", (_e, argv) => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
      const files = getFileArgs(argv);
      if (files.length) mainWindow.webContents.send("open-files", files.map(fileURL));
    }
  });
  app.whenReady().then(() => createWindow(getFileArgs(process.argv)));
}

app.on("window-all-closed", () => app.quit());
