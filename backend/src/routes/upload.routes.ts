import express from "express";
import fs from "fs";
import path from "path";

const router = express.Router();

router.post("/", (req, res) => {
    try {
        const { fileName, fileData } = req.body;

        if (!fileName || !fileData) {
            return res.status(400).json({ error: "Missing data" });
        }

        const base64Data = fileData.replace(/^data:.+;base64,/, "");
        const buffer = Buffer.from(base64Data, "base64");
        const filePath = path.join(__dirname, "../../uploads", fileName);

        fs.writeFileSync(filePath, buffer);
        res.json({ fileName });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Upload failed" });
    }
});

export default router;