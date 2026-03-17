import { Request, Response } from "express";
import * as serviceService from "../services/service.service";

type Params = {
  id: string;
};

export const getServices = async (req: Request, res: Response) => {
    try {
        const services = await serviceService.getServices();
        res.json(services);
    } 
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const getService = async (req: Request<Params>, res: Response) => {
    try {
        const service = await serviceService.getService(req.params.id);
        res.json(service);
    } 
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const createService = async (req: Request, res: Response) => {
    try {
        const service = await serviceService.createService(req.body);
        res.json(service);
    } 
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const updateService = async (req: Request<Params>, res: Response) => {
    try {
        const service = await serviceService.updateService(req.params.id, req.body);
        res.json(service);
    } 
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};