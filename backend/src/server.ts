import cors from "cors";
import express from "express";
import { backupDatabase } from "./backup";
import clientRoutes from "./routes/client.routes";
import invoicesRoutes from "./routes/invoice.routes";
import serviceRoutes from "./routes/service.routes";
import settingsRoutes from "./routes/setting.routes";
import uploadRoutes from "./routes/upload.routes";
import path from "path";

const app = express();

app.use(cors());
app.use(express.json());
backupDatabase();

app.use("/clients", clientRoutes);
app.use("/services", serviceRoutes);
app.use("/invoices", invoicesRoutes);
app.use("/settings", settingsRoutes);

app.use("/upload", uploadRoutes);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
