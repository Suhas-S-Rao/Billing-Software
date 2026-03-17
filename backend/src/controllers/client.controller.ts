import { Request, Response } from "express";
import * as clientService from "../services/client.service";

type Params = {
  id: string;
};

export const getClients = async (req: Request, res: Response) => {
    try {
        const clients = await clientService.getClients();
        res.json(clients);
    } 
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const getClient = async (req: Request<Params>, res: Response) => {
    try {
        const client = await clientService.getClient(req.params.id);
        res.json(client);
    } 
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const createClient = async (req: Request, res: Response) => {
    try {
        const client = await clientService.createClient(req.body);
        res.json(client);
    } 
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const updateClient = async (req: Request<Params>, res: Response) => {
    try {
        const client = await clientService.updateClient(req.params.id, req.body);
        res.json(client);
    } 
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};