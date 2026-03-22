import { createContext, useContext, useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { api } from "../api/api";
import type { ClientData, CompanySettings, InvoiceData, PrintSettings, ServiceData } from "../types";
type DataContextType = {
    clients: ClientData[]
    setClients: Dispatch<SetStateAction<ClientData[]>>
    services: ServiceData[]
    setServices: Dispatch<SetStateAction<ServiceData[]>>
    invoices: InvoiceData[]
    setInvoices: Dispatch<SetStateAction<InvoiceData[]>>
    printSettings: PrintSettings[]
    companySettings: CompanySettings
    refreshClients: () => void
    refreshServices: () => void
    refreshInvoices: () => void
    refreshPrintSettings: () => void
    refreshCompanySettings: () => void
};

const DataContext = createContext<DataContextType | null>(null);

export const DataProvider = ({ children }: { children: React.ReactNode }) => {
    const [loading, setLoading] = useState(true);
    const [clients, setClients] = useState<ClientData[]>([]);
    const [services, setServices] = useState<ServiceData[]>([]);
    const [invoices, setInvoices] = useState<InvoiceData[]>([]);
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
    const refreshInvoices = async () => {
        const data = await api.getInvoices();
        setInvoices(data);
    }
    useEffect(() => {
        const loadData = async () => {
            await Promise.all([
                refreshClients(),
                refreshServices(),
                refreshInvoices(),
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
                setClients,
                services,
                setServices,
                invoices,
                setInvoices,
                printSettings,
                companySettings: companySettings!,
                refreshClients,
                refreshServices,
                refreshInvoices,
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