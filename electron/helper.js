const os = require("os");
const fs = require("fs");
const path = require("path");
const net = require("net");
const { machineIdSync } = require("node-machine-id");
const checkDiskSpace = require("check-disk-space").default;
const crypto = require("crypto");
const APP_FOLDER = path.join(os.homedir(), "AppData", "Roaming", "Deyaka");
const configPath = path.join(os.homedir(), ".deyaka_config.json");
const algorithm = "aes-256-cbc";
const iv = crypto.randomBytes(16);
const dns = require("dns");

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
        ram: `${Math.round(os.totalmem() / 1024 ** 3)}`,
        storage: `${Math.round(disk.free / 1024 ** 3)}`,
        deviceId: machineIdSync(),
        cpu: `${os.cpus()[0].model}`,
    };
}

// 🔹 Main function
async function runSystemCheck() {
    const [portOk, systemInfo] = await Promise.all([checkPort(5000), getSystemInfo()]);

    return {
        checks: {
            dbExists: checkDatabase(),
            portOpen: portOk,
            folder: checkAppFolder(),
            write: checkWritePermission(),
            diskOk: systemInfo.storage > 3,
        },
        system: systemInfo,
    };
}

// 🔹 Approval check
function getAppData() {
    try {
        if (!fs.existsSync(configPath)) return false;

        const file = JSON.parse(fs.readFileSync(configPath, "utf8"));
        let data = decrypt(file);
        return data;
    } catch {
        return null;
    }
}

function getLoginData() {
    try {
        const data = getAppData();
        return { currentUsername: data.username, currentPassword: data.password };
    } catch {
        return false;
    }
}

function resetLoginData(data) {
    try {
        let currentData = getAppData();
        currentData["username"] = data.username;
        currentData["password"] = data.password;
        currentData["rememberUsername"] = data.rememberUsername;
        return setAppDetails({ ...currentData});
    } catch {
        return false;
    }
}

function decrypt(encryptedData) {
    const decipher = crypto.createDecipheriv(algorithm, crypto.createHash("sha256").update(machineIdSync()).digest(), Buffer.from(encryptedData.iv, "hex"));

    let decrypted = decipher.update(encryptedData.content, "hex", "utf8");
    decrypted += decipher.final("utf8");
    return JSON.parse(decrypted);
}

// 🔹 Set approval
function setAppDetails(data) {
    try {
        let updatedData = data;
        updatedData["approved"] = true;
        const encryptedData = encrypt(updatedData);
        fs.writeFileSync(configPath, JSON.stringify(encryptedData, null, 2));
        return true;
    } catch (err) {
        console.error("❌ Error writing file:", err);
        return false;
    }
}

function encrypt(data) {
    const cipher = crypto.createCipheriv(algorithm, crypto.createHash("sha256").update(machineIdSync()).digest(), iv);

    let encrypted = cipher.update(JSON.stringify(data), "utf8", "hex");
    encrypted += cipher.final("hex");

    return {
        iv: iv.toString("hex"),
        content: encrypted,
    };
}

function checkInternet() {
    return new Promise((resolve) => {
        dns.lookup("google.com", (err) => {
            resolve(!err);
        });
    });
}

module.exports = {
    getAppData,
    setAppDetails,
    runSystemCheck,
    getLoginData,
    resetLoginData,
    checkInternet,
};
