import fs from "fs";
import path from "path";

const backupDatabase = () => {
    try {
        const dbPath = path.join(process.cwd(), "deyaka.db");
        const backupDir = path.join(process.cwd(), "backup");
        if (fs.existsSync(dbPath)) {
            const backupFile = path.join(backupDir, `deyaka_${getFormattedTimestamp()}.db`);

            fs.copyFileSync(dbPath, backupFile);
            console.log("✅ Backup created:", backupFile);

            const files = fs.readdirSync(backupDir).sort();
            if (files.length > 5) {
                fs.unlinkSync(path.join(backupDir, files[0]));
            }
        }
    } catch (err) {
        console.error("❌ Backup failed:", err);
    }
};
const getFormattedTimestamp = () => {
    const now = new Date();

    const formatted = now.toLocaleString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });

    return formatted.replace(/\//g, "-").replace(/, /g, "-").replace(/:/g, "-");
};
export default backupDatabase;
