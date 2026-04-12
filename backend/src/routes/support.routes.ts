import express from "express";
import * as serviceController from "../controllers/support.controller";

const router = express.Router();

router.post("/sendSupportEmail", serviceController.sendSupportEmail);

export default router;