const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
    window: {
        minimize: () => ipcRenderer.send("minimize"),
        maximize: () => ipcRenderer.send("maximize"),
        close: () => ipcRenderer.send("close"),
        print: () => ipcRenderer.send("print"),
    },
    app: {
        saveAppData: (data) => ipcRenderer.invoke("save-app-data", data),
        getLoginData: () => ipcRenderer.invoke("get-login-data"),
        resetLoginData: (data) => ipcRenderer.invoke("reset-login-data", data),
        getAppData: () => ipcRenderer.invoke("get-app-data"),
        runSystemCheck: () => ipcRenderer.invoke("system-check"),
        loginSuccess: () => ipcRenderer.invoke("login-success"),
        checkInternet: () => ipcRenderer.invoke("check-internet"),
    },
});
