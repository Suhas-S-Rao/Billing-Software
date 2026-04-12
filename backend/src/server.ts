import cors from "cors";
import express from "express";
import path from "path";
import backupDatabase from "../src/backup";
import clientRoutes from "./routes/client.routes";
import invoicesRoutes from "./routes/invoice.routes";
import serviceRoutes from "./routes/service.routes";
import settingsRoutes from "./routes/setting.routes";
import supportRoutes from "./routes/support.routes";
import uploadRoutes from "./routes/upload.routes";
import { updateOverdueInvoicesOnce } from "./services/invoiceStatus.service";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/clients", clientRoutes);
app.use("/services", serviceRoutes);
app.use("/invoices", invoicesRoutes);
app.use("/settings", settingsRoutes);
app.use("/support", supportRoutes);
app.use("/upload", uploadRoutes);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

async function startServer() {
    try {
        // ✅ Run overdue check FIRST
        await updateOverdueInvoicesOnce();

        // ✅ Backup (optional order — your choice)
        backupDatabase();

        // ✅ Then start server
        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });

    } catch (error) {
        console.error("❌ Failed to start server:", error);
    }
}

startServer();