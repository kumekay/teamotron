const { app, BrowserWindow, shell } = require("electron");
const apps = require("./config");

// Pretend to be Chrome so Teams doesn't disable features
const chromeVersion = process.versions.chrome;
const userAgent = `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVersion} Safari/537.36`;
app.userAgentFallback = userAgent;

const appKey = process.argv.find((a) => a.startsWith("--app="))?.split("=")[1] || "teams";
const appConfig = apps[appKey];

if (!appConfig) {
  console.error(`Unknown app: ${appKey}. Available: ${Object.keys(apps).join(", ")}`);
  process.exit(1);
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 900,
    title: appConfig.name,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  win.setMenuBarVisibility(false);

  // Grant permissions for microphone, camera, notifications, etc.
  win.webContents.session.setPermissionRequestHandler((webContents, permission, callback) => {
    callback(true);
  });

  win.webContents.session.setPermissionCheckHandler((webContents, permission) => {
    return true;
  });

  win.loadURL(appConfig.url);
  return win;
}

// Single instance: if already running, focus existing window
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  let mainWindow;

  app.on("second-instance", () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    mainWindow = createWindow();
  });

  app.on("window-all-closed", () => {
    app.quit();
  });
}
