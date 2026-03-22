
import { spawn } from "child_process";
import path from "path";

let backendProcess: any;

export const startBackend = () => {
    if (backendProcess) return;

    backendProcess = spawn("node", [path.join(__dirname, "../backend/dist/server.js")], {
        stdio: "inherit",
        shell: true,
    });

    console.log("✅ Backend started");
};

export const stopBackend = () => {
    if (backendProcess) {
        backendProcess.kill();
        backendProcess = null;
    }
};