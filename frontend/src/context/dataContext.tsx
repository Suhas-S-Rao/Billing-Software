import { createContext, useContext, useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { useApi } from "../api/api";
import { useLoader } from "../hooks/useLoader";
import { useToast } from "../hooks/useToast";
import type { ClientData, CompanySettings, InvoiceData, PrintSettings, ServiceData } from "../types";
type DataContextType = {
    clients: ClientData[];
    setClients: Dispatch<SetStateAction<ClientData[]>>;
    services: ServiceData[];
    setServices: Dispatch<SetStateAction<ServiceData[]>>;
    invoices: InvoiceData[];
    setInvoices: Dispatch<SetStateAction<InvoiceData[]>>;
    printSettings: PrintSettings[];
    companySettings: CompanySettings;
    setCompanySettings: Dispatch<SetStateAction<CompanySettings | undefined>>;
    setPrintSettings: Dispatch<SetStateAction<PrintSettings[]>>;
    loadData: () => void;
};

const DataContext = createContext<DataContextType | null>(null);

export const DataProvider = ({ children }: { children: React.ReactNode }) => {
    const [clients, setClients] = useState<ClientData[]>([]);
    const [services, setServices] = useState<ServiceData[]>([]);
    const [invoices, setInvoices] = useState<InvoiceData[]>([]);
    const [printSettings, setPrintSettings] = useState<PrintSettings[]>([]);
    const [companySettings, setCompanySettings] = useState<CompanySettings>();

    const api = useApi();
    const toast = useToast();
    const loader = useLoader();

    const loadData = async () => {
        let hasIssue = false;
        await Promise.all([
            api
                .getClients()
                .then((data) => data && setClients(data))
                .catch(() => (hasIssue = true)),
            api
                .getServices()
                .then((data) => data && setServices(data))
                .catch(() => (hasIssue = true)),

            api
                .getInvoices()
                .then((data) => data && setInvoices(data))
                .catch(() => (hasIssue = true)),

            api
                .getPrintSettings()
                .then((data) => data && setPrintSettings(data))
                .catch(() => (hasIssue = true)),

            api
                .getCompanySettings()
                .then((data) => data && setCompanySettings(data))
                .catch(() => (hasIssue = true)),
        ]).then(() => {
            if (hasIssue) {
                loader.show("Restart App");
                toast.showToast("Please restart the application.", "error");
            } else {
                loader.hide("Restart App");
            }
        });
    };

    useEffect(() => {
        loadData();
    }, []);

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
                setCompanySettings,
                setPrintSettings,
                loadData,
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
