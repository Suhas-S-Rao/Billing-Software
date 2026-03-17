import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/api";
import type { ClientData, CompanySettings, PrintSettings, ServiceData } from "../types";
type DataContextType = {
    clients: ClientData[]
    services: ServiceData[]
    printSettings: PrintSettings[]
    companySettings: CompanySettings
    refreshClients: () => void
    refreshServices: () => void
    refreshPrintSettings: () => void
    refreshCompanySettings: () => void
};

const DataContext = createContext<DataContextType | null>(null);

export const DataProvider = ({ children }: { children: React.ReactNode }) => {
    const [loading, setLoading] = useState(true);
    const [clients, setClients] = useState<ClientData[]>([]);
    const [services, setServices] = useState<ServiceData[]>([]);
    const [printSettings, setPrintSettings] = useState<PrintSettings[]>([]);
    const [companySettings, setCompanySettings] = useState<CompanySettings>();

    const refreshClients = async () => {
        const data = await api.getClients();
        setClients(data);
    };
    const refreshServices = async () => {
        const data = await api.getServices();
        setServices(data);
    };
    const refreshPrintSettings = async () => {
        const data = await api.getPrintSettings();
        setPrintSettings(data);
    }
    const refreshCompanySettings = async () => {
        const data = await api.getCompanySettings();
        setCompanySettings(data);
    }
    useEffect(() => {
        const loadData = async () => {
            await Promise.all([
                refreshClients(),
                refreshServices(),
                refreshPrintSettings(),
                refreshCompanySettings()
            ]);
            setLoading(false);
        };

        loadData();
    }, []);
    if (loading) return null;
    return (
        <DataContext.Provider
            value={{
                clients,
                services,
                printSettings,
                companySettings: companySettings!,
                refreshClients,
                refreshServices,
                refreshPrintSettings,
                refreshCompanySettings
            }}
        >
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) throw new Error("useData must be used inside DataProvider");
    return context;
};