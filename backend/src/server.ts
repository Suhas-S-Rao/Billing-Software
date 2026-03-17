import cors from "cors";
import express from "express";
import path from "path";
import clientRoutes from "./routes/client.routes";
import invoicesRoutes from "./routes/invoice.routes";
import serviceRoutes from "./routes/service.routes";
import settingsRoutes from "./routes/setting.routes";
import { backupDatabase } from "./backup";

const app = express();

app.use(cors());
app.use(express.json());
backupDatabase();

app.use("/clients", clientRoutes);
app.use("/services", serviceRoutes);
app.use("/invoices", invoicesRoutes);
app.use("/settings", settingsRoutes);

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
