const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
    window: {
        minimize: () => ipcRenderer.send("minimize"),
        maximize: () => ipcRenderer.send("maximize"),
        close: () => ipcRenderer.send("close"),
        isMaximized: () => ipcRenderer.invoke("isMaximized"),
    },
    app: {
        saveAppData: () => ipcRenderer.invoke("save-app-data"),
        runSystemCheck: () => ipcRenderer.invoke("system-check"),
        startApp: () => ipcRenderer.invoke("start-app"),
    }
});