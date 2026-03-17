import express from "express";
import * as invoiceController from "../controllers/inovice.controller";

const router = express.Router();

router.get("/", invoiceController.getInvoices);
router.get("/:id", invoiceController.getInvoice);
router.post("/", invoiceController.createInvoice);
router.put("/:id", invoiceController.updateInvoice);

export default router;