const { app, BrowserWindow, ipcMain, screen } = require("electron");
const path = require("path");
const { spawn } = require("child_process");
const { setAppDetails, runSystemCheck, getAppData, getLoginData, resetLoginData, checkInternet } = require("./helper");

// 🔥 Fix cache permission issue
app.setPath("userData", path.join(app.getPath("appData"), "Deyaka"));
app.commandLine.appendSwitch("high-dpi-support", "1");

let mainWindow;
let approvalWindow;
let loginWindow;
let backendProcess;

function createSetupWindow() {
    approvalWindow = new BrowserWindow({
        width: 850,
        height: 650,
        resizable: false,
        autoHideMenuBar: true,
        icon: path.join(__dirname, "assets/Deyaka Favicon.ico"),
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false,
            enableRemoteModule: false,
        },
    });

    approvalWindow.loadFile(path.join(__dirname, "./setup/setup.html"));
    approvalWindow.webContents.openDevTools();

    // blockDevTools(approvalWindow);
}

function createLoginScreen() {
    loginWindow = new BrowserWindow({
        width: 850,
        height: 650,
        resizable: false,
        autoHideMenuBar: true,
        icon: path.join(__dirname, "assets/Deyaka Favicon.ico"),
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false,
            enableRemoteModule: false,
        },
    });

    loginWindow.loadFile(path.join(__dirname, "./login/login.html"));
    loginWindow.webContents.openDevTools();
    //blockDevTools(loginWindow);
}

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        autoHideMenuBar: true,
        title: "Deyaka",
        icon: path.join(__dirname, "assets/Deyaka Favicon.ico"),
        frame: false,
        minimizable: true,
        maximizable: false,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false,
            enableRemoteModule: false,
            sandbox: false,
        },
    });

    mainWindow.setMenu(null);
    mainWindow.maximize();
    mainWindow.on("unmaximize", () => {
        mainWindow.maximize();
    });
    mainWindow.on("will-move", (event) => {
        if (mainWindow.isMaximized()) {
            event.preventDefault();
        }
    });
    mainWindow.loadFile(path.join(__dirname, "../frontend/dist/index.html"));

    mainWindow.webContents.on("ready-to-show", () => {
        applyZoom();
        mainWindow.maximize();
    });
    mainWindow.on("resize", () => {
        applyZoom();
    });
    mainWindow.webContents.openDevTools();
    // blockDevTools(approvalWindow);
}

function PrintDialogOpen() {
    if (mainWindow) {
        mainWindow.webContents.print({
            silent: false,
            printBackground: true,
            color: true,
            landscape: false,
            pagesPerSheet: 1,
            collate: true,
            margins: { marginType: "none" },
        });
    }
}

function blockDevTools(win) {
    if (!win) return;
    win.webContents.on("before-input-event", (event, input) => {
        const blocked = input.key === "F12" || (input.control && input.shift && ["i", "j", "c"].includes(input.key.toLowerCase()));

        if (blocked) event.preventDefault();
    });

    win.webContents.on("devtools-opened", () => {
        win.webContents.closeDevTools();
    });

    win.webContents.on("context-menu", (e) => e.preventDefault());
}

function applyZoom() {
    const display = screen.getPrimaryDisplay();
    const { width } = display.size;

    let scaleFactor = 1;

    if (width <= 1400) scaleFactor = 0.65;
    else if (width <= 1600) scaleFactor = 0.75;
    else if (width <= 1920) scaleFactor = 0.85;
    else if (width <= 2560) scaleFactor = 1;
    else scaleFactor = 1.1;
    if (mainWindow && mainWindow.webContents) {
        mainWindow.webContents.setZoomFactor(scaleFactor);
    }
}

function startBackend() {
    const backendDir = path.join(__dirname, "../backend");

    const backendPath = app.isPackaged ? path.join(process.resourcesPath, "backend", "dist", "src", "server.js") : path.join(backendDir, "dist", "src", "server.js");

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
    const data = getAppData();
    if (data.approved) {
        if (data.username && data.password) {
            createLoginScreen();
        } else {
            startApp();
        }
    } else {
        createSetupWindow();
    }
});

function startApp() {
    startBackend();
    createWindow();
}

// ======================
// 🔌 IPC HANDLERS
// ======================
ipcMain.handle("save-app-data", async (event, data) => {
    if (setAppDetails(data)) {
        startApp();
        approvalWindow?.close();
    }
});

ipcMain.handle("get-login-data", async () => {
    return await getLoginData();
});

ipcMain.handle("reset-login-data", async (event, data) => {
    return await resetLoginData(data);
});

ipcMain.handle("get-app-data", async () => {
    return await getAppData();
});

ipcMain.handle("system-check", async () => {
    return await runSystemCheck();
});

ipcMain.handle("check-internet", async () => {
    return await checkInternet();
});

ipcMain.handle("login-success", () => {
    startApp();
    loginWindow?.close();
});

// Window controls (for your custom UI)
ipcMain.on("minimize", () => mainWindow?.minimize());
ipcMain.on("maximize", () => mainWindow?.maximize());

ipcMain.on("close", () => mainWindow?.close());

ipcMain.on("print", () => PrintDialogOpen());
// ======================
// 🧹 CLEAN EXIT
// ======================
app.on("window-all-closed", () => {
    if (backendProcess) backendProcess.kill();
    app.quit();
});
