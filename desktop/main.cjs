// Desktop shell: loads the built web app in a native frameless window with
// Windows 11 caption buttons drawn over our own title bar.
const { app, BrowserWindow, Menu, shell } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1180,
    height: 720,
    minWidth: 560,
    minHeight: 360,
    title: "MO-PLAYER",
    backgroundColor: "#0b0c0f",
    icon: path.join(__dirname, "resources", "icon.ico"),
    titleBarStyle: "hidden",
    titleBarOverlay: { color: "#0f1115", symbolColor: "#cbd5e1", height: 40 },
    webPreferences: { contextIsolation: true, autoplayPolicy: "no-user-gesture-required" },
  });
  Menu.setApplicationMenu(null);
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });
  win.loadFile(path.join(__dirname, "dist", "index.html"));
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => app.quit());
