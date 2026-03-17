import { Request, Response } from "express";
import * as serviceService from "../services/service.service";

type Params = {
  id: string;
};

export const getInvoices = async (req: Request, res: Response) => {
    try {
        const clients = await serviceService.getServices();
        res.json(clients);
    } 
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const getInvoice = async (req: Request<Params>, res: Response) => {
    try {
        const client = await serviceService.getService(req.params.id);
        res.json(client);
    } 
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const createInvoice = async (req: Request, res: Response) => {
    try {
        const client = await serviceService.createService(req.body);
        res.json(client);
    } 
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const updateInvoice = async (req: Request<Params>, res: Response) => {
    try {
        const client = await serviceService.updateService(req.params.id, req.body);
        res.json(client);
    } 
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};