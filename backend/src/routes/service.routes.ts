import express from "express";
import * as serviceController from "../controllers/service.controller";

const router = express.Router();

router.get("/", serviceController.getServices);
router.get("/:id", serviceController.getService);
router.post("/", serviceController.createService);
router.put("/:id", serviceController.updateService);

export default router;