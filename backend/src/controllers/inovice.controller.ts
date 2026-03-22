import { Request, Response } from "express";
import * as invoiceService from "../services/invoice.service";

type Params = {
    id: string;
};

export const getInvoices = async (req: Request, res: Response) => {
    try {
        const invoices = await invoiceService.getInvoices();
        res.json(invoices);
    }
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const getInvoice = async (req: Request<Params>, res: Response) => {
    try {
        const invoice = await invoiceService.getInvoice(req.params.id);
        res.json(invoice);
    }
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const createInvoice = async (req: Request, res: Response) => {
    try {
        const invoice = await invoiceService.createInvoices(req.body);
        res.json(invoice);
    }
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};

export const updateInvoice = async (req: Request<Params>, res: Response) => {
    try {
        const invoice = await invoiceService.updateInvoice(req.params.id, req.body);
        res.json(invoice);
    }
    catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
};
