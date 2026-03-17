import express from "express";
import * as uploadController from "../controllers/upload.controller";

const router = express.Router();

router.post("/", uploadController.uploadImage);

export default router;