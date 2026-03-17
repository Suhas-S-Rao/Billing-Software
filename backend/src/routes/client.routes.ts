import express from "express";
import * as clientController from "../controllers/client.controller";

const router = express.Router();

router.get("/", clientController.getClients);
router.get("/:id", clientController.getClient);
router.post("/", clientController.createClient);
router.put("/:id", clientController.updateClient);

export default router;