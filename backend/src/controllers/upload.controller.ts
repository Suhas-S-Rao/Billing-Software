import fs from "fs";
import path from "path";
import { Request, Response } from "express";

export const uploadImage = async (req: Request, res: Response) => {
    try {
        const { fileName, fileData } = req.body;

        if (!fileName || !fileData) {
            return res.status(400).json({ error: "Missing data" });
        }

        const uploadsDir = path.join(process.cwd(), "uploads");

        const baseName = fileName.split(".")[0];

        const files = fs.readdirSync(uploadsDir);

        files.forEach((file) => {
            const existingBase = file.split(".")[0];

            if (existingBase === baseName) {
                fs.unlinkSync(path.join(uploadsDir, file));
            }
        });

        const base64Data = fileData.replace(/^data:.+;base64,/, "");
        const buffer = Buffer.from(base64Data, "base64");

        const filePath = path.join(uploadsDir, fileName);

        fs.writeFileSync(filePath, buffer);

        res.json({ fileName });

    } 
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Upload failed" });
    }
};