const os = require("os");
const fs = require("fs");
const path = require("path");
const net = require("net");
const { machineIdSync } = require("node-machine-id");
const checkDiskSpace = require("check-disk-space").default;

const APP_FOLDER = path.join(os.homedir(), "AppData", "Roaming", "Deyaka");
const configPath = path.join(os.homedir(), ".deyaka_config.json");

// 🔹 Port check
function checkPort(port) {
    return new Promise((resolve) => {
        const server = net.createServer();

        server.once("error", () => resolve(false));

        server.once("listening", () => {
            server.close();
            resolve(true);
        });

        server.listen(port);
    });
}

// 🔹 DB check (simple file check for now)
function checkDatabase() {
    try {
        const dbPath = path.join(__dirname, "../backend/deyaka.db");
        return fs.existsSync(dbPath);
    } catch {
        return false;
    }
}

// 🔹 Folder check + auto-create
function checkAppFolder() {
    try {
        if (!fs.existsSync(APP_FOLDER)) {
            fs.mkdirSync(APP_FOLDER, { recursive: true });
        }
        return true;
    } catch {
        return false;
    }
}

// 🔹 Write permission check
function checkWritePermission() {
    try {
        const testFile = path.join(APP_FOLDER, "test.txt");
        fs.writeFileSync(testFile, "test");
        fs.unlinkSync(testFile);
        return true;
    } catch {
        return false;
    }
}

// 🔹 System Info
async function getSystemInfo() {
    const disk = await checkDiskSpace("C:");

    return {
        os: `${os.type()} ${os.release()}`,
        ram: `${Math.round(os.totalmem() / (1024 ** 3))} GB`,
        storage: `${Math.round(disk.free / (1024 ** 3))} GB free`,
        deviceId: machineIdSync(),
    };
}

// 🔹 Main function
async function runSystemCheck() {
    const [portOk, systemInfo] = await Promise.all([
        checkPort(5000),
        getSystemInfo(),
    ]);

    return {
        checks: {
            db: checkDatabase(),
            port: portOk,
            folder: checkAppFolder(),
            write: checkWritePermission(),
        },
        system: systemInfo,
    };
}

// 🔹 Approval check
function isApproved() {
    try {
        if (!fs.existsSync(configPath)) return false;

        const data = JSON.parse(fs.readFileSync(configPath, "utf-8"));
        return data.approved === true;
    } catch {
        return false;
    }
}

// 🔹 Set approval
function setAppDetails() {
    fs.writeFileSync(
        configPath,
        JSON.stringify({ approved: true }, null, 2)
    );
}

module.exports = {
    isApproved,
    setAppDetails,
    runSystemCheck,
};