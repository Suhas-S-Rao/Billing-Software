const { app, BrowserWindow, ipcMain, screen } = require("electron");
const path = require("path");
const { spawn } = require("child_process");
const { isApproved, setAppDetails, runSystemCheck } = require("./setup");

// 🔥 Fix cache permission issue
app.setPath("userData", path.join(app.getPath("appData"), "Deyaka"));
app.commandLine.appendSwitch("high-dpi-support", "1");

let mainWindow;
let approvalWindow;
let backendProcess;

function createSetupWindow() {
    approvalWindow = new BrowserWindow({
        width: 600,
        height: 500,
        resizable: false,
        autoHideMenuBar: true,
        icon: path.join(__dirname, "assets/Deyaka Favicon.ico"),
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
        },
    });

    approvalWindow.loadFile(path.join(__dirname, "./setup.html"));
}

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        autoHideMenuBar: true,
        title: "Deyaka",
        icon: path.join(__dirname, "assets/Deyaka Favicon.ico"),
        frame: false,
        resizable: false,
        minimizable: true,
        maximizable: true,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: false
        },
    });

    mainWindow.setMenu(null);
    mainWindow.maximize();

    mainWindow.loadFile(
        path.join(__dirname, "../frontend/dist/index.html")
    );

    mainWindow.webContents.on("ready-to-show", () => {
        applyZoom();
        mainWindow.maximize();
    });
    mainWindow.on("resize", () => {
        applyZoom();
    });
    mainWindow.webContents.openDevTools();
}

function applyZoom() {
    const display = screen.getPrimaryDisplay();
    const { width } = display.size;

    let scaleFactor = 1;

    if (width <= 1400) scaleFactor = 0.75;
    else if (width <= 1600) scaleFactor = 0.85;
    else if (width <= 1920) scaleFactor = 1;
    else if (width <= 2560) scaleFactor = 1.1;
    else scaleFactor = 1.25;

    if (mainWindow && mainWindow.webContents) {
        mainWindow.webContents.setZoomFactor(scaleFactor);
    }
}

function startBackend() {
    const backendDir = path.join(__dirname, "../backend");

    const backendPath = app.isPackaged
        ? path.join(process.resourcesPath, "backend", "dist", "src", "server.js")
        : path.join(backendDir, "dist", "src", "server.js");

    console.log("Starting backend...");
    console.log("Backend path:", backendPath);

    backendProcess = spawn("node", [backendPath], {
        cwd: backendDir,
        env: process.env,
    });

    backendProcess.stdout.on("data", (data) => {
        console.log("Backend:", data.toString());
    });

    backendProcess.stderr.on("data", (data) => {
        console.error("Backend Error:", data.toString());
    });
}

app.whenReady().then(() => {
    if (isApproved()) {
        startBackend();
        createWindow();
    }
    else {
        createSetupWindow();
    }
});

// ======================
// 🔌 IPC HANDLERS
// ======================
ipcMain.handle("save-app-data", () => {
    setAppDetails();
});

ipcMain.handle("system-check", async () => {
    return await runSystemCheck();
});

ipcMain.handle("start-app", () => {
    startBackend();
    createWindow();
});

// Window controls (for your custom UI)
ipcMain.on("minimize", () => mainWindow?.minimize());

ipcMain.on("maximize", () => {
    if (mainWindow?.isMaximized()) {
        mainWindow.unmaximize();
    } else {
        mainWindow?.maximize();
    }
});

ipcMain.on("close", () => mainWindow?.close());

ipcMain.handle("isMaximized", () => {
    return mainWindow?.isMaximized();
});

// ======================
// 🧹 CLEAN EXIT
// ======================
app.on("window-all-closed", () => {
    if (backendProcess) backendProcess.kill();
    app.quit();
});
