
import { Request, Response } from "express";
import * as supportService from "../services/support.service";

export const sendSupportEmail = async (req: Request, res: Response) => {
    try {
        const service = await supportService.sendSupportEmail(req.body);
        res.json(service);
    } 
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};