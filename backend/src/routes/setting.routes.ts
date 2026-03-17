import express from "express";
import * as settingController from "../controllers/setting.controller";

const router = express.Router();

router.get("/printSettings", settingController.getPrintSettings);
router.put("/printSettings/:id", settingController.updatePrintSetting);
router.get("/companySettings", settingController.getCompanySettings);
router.put("/companySettings", settingController.updateCompanySetting);
router.get("/backup/export", settingController.getBackup);

export default router;