import { Request, Response } from "express";
import * as settingService from "../services/setting.service";

type Params = {
    id: string;
};

export const getPrintSettings = async (req: Request, res: Response) => {
    try {
        const services = await settingService.getPrintSettings();
        res.json(services);
    } catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const updatePrintSetting = async (req: Request<Params>, res: Response) => {
    try {
        const service = await settingService.updatePrintSetting(req.params.id, req.body);
        res.json(service);
    } catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const getCompanySettings = async (req: Request, res: Response) => {
    try {
        const services = await settingService.getCompanySettings();
        res.json(services);
    } catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const updateCompanySetting = async (req: Request, res: Response) => {
    try {
        const service = await settingService.updateCompanySetting(req.body);
        res.json(service);
    } catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

