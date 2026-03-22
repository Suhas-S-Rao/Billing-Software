import fs from "fs";
import path from "path";

const backupDatabase = () => {
    try {
        const dbPath = path.join(process.cwd(), "prisma", "deyaka.db");
        const backupDir = path.join(process.cwd(), "backup");
        if (fs.existsSync(dbPath)) {
            const backupFile = path.join(backupDir, `deyaka_${Date.now()}.db`);

            fs.copyFileSync(dbPath, backupFile);
            console.log("✅ Backup created:", backupFile);

            const files = fs.readdirSync(backupDir).sort();
            if (files.length > 5) {
                fs.unlinkSync(path.join(backupDir, files[0]));
            }
        }
    }
    catch (err) {
        console.error("❌ Backup failed:", err);
    }
}

export default backupDatabase;