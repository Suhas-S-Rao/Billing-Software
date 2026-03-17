import { Request, Response } from "express";
import * as settingService from "../services/setting.service";
import fs from "fs";
import path from "path";
import { backupDatabase } from "../backup";

type Params = {
    id: string;
};
const dbPath = path.join(process.cwd(), "prisma", "deyaka.db");

export const getPrintSettings = async (req: Request, res: Response) => {
    try {
        const services = await settingService.getPrintSettings();
        res.json(services);
    }
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const updatePrintSetting = async (req: Request<Params>, res: Response) => {
    try {
        const service = await settingService.updatePrintSetting(req.params.id, req.body);
        res.json(service);
    }
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const getCompanySettings = async (req: Request, res: Response) => {
    try {
        const services = await settingService.getCompanySettings();
        res.json(services);
    }
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const updateCompanySetting = async (req: Request, res: Response) => {
    try {
        const service = await settingService.updateCompanySetting(req.body);
        res.json(service);
    }
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const getBackup = async (req: Request, res: Response) => {
    try {

        if (!fs.existsSync(dbPath)) {
            return res.status(404).send("Database not found");
        }

        res.download(dbPath, "deyaka-backup.db");
    }
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const importBackup = async (req: Request, res: Response) => {
    try {
        if (!req.body || req.body.length === 0) {
            return res.status(400).send("No file received");
        }
        backupDatabase();
        fs.writeFileSync(dbPath, req.body);
        res.send("✅ Database restored. Restart server.");
    }
    catch (err) {
        console.error(err);
        res.status(500).send("Restore failed");
    }
};