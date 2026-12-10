// Optional desktop shell for MO-PLAYER (Windows / macOS / Linux).
//
//   npm run build
//   npm i -D electron
//   npx electron electron/main.cjs
//
// Electron ships with H.264 / AAC / MP3 codecs, so MP4 files play out of the box.
const { app, BrowserWindow, Menu } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1180,
    height: 720,
    minWidth: 560,
    minHeight: 360,
    title: "MO-PLAYER",
    backgroundColor: "#0b0c0f",
    icon: path.join(__dirname, "..", "public", "icons", "icon-512.png"),
    // Native Windows 11 caption buttons drawn over our own title bar
    titleBarStyle: "hidden",
    titleBarOverlay: { color: "#0f1115", symbolColor: "#cbd5e1", height: 40 },
    webPreferences: {
      contextIsolation: true,
      autoplayPolicy: "no-user-gesture-required",
    },
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, "..", "dist", "index.html"));
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => app.quit());
