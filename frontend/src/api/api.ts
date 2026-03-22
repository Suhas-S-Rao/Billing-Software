import { BASE_URL } from "../constants";
import type { ClientData, CompanySettings, InvoiceData, PrintSettings, ServiceData } from "../types";

const request = async <T>(url: string, options?: RequestInit): Promise<T> => {
    const res = await fetch(`${BASE_URL}${url}`, {
        headers: {
            "Content-Type": "application/json",
            ...(options?.headers || {})
        },
        ...options
    });
    if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || "API Error");
    }
    return res.json();
};

export const api = {
    // CLIENTS
    getClients: () => request<ClientData[]>(`/clients`),
    createClient: (data: ClientData) => request<ClientData>(`/clients`, { method: "POST", body: JSON.stringify(data) }),
    updateClient: (data: ClientData) => request<ClientData>(`/clients/${data.id}`, { method: "PUT", body: JSON.stringify(data) }),

    // SERVICES
    getServices: () => request<ServiceData[]>(`/services`),
    createService: (data: ServiceData) => request<ServiceData>(`/services`, { method: "POST", body: JSON.stringify(data) }),
    updateService: (data: ServiceData) => request<ServiceData>(`/services/${data.id}`, { method: "PUT", body: JSON.stringify(data) }),

    // SETTINGS
    getPrintSettings: () => request<PrintSettings[]>(`/settings/printSettings`),
    updatePrintSettings: (data: PrintSettings) => request<PrintSettings>(`/settings/printSettings/${data.id}`, { method: "PUT", body: JSON.stringify(data) }),

    getCompanySettings: () => request<CompanySettings>(`/settings/companySettings`),
    updateCompanySettings: (data: CompanySettings) => request<CompanySettings>(`/settings/companySettings`, { method: "PUT", body: JSON.stringify(data) }),

    // INVOICES
    getInvoices: () => request<InvoiceData[]>(`/invoices`),
    createInvoice: (data: InvoiceData) => request<InvoiceData>(`/invoices`, { method: "POST", body: JSON.stringify(data) }),
    updateInvoice: (data: InvoiceData) => request<InvoiceData>(`/invoices/${data.id}`, { method: "PUT", body: JSON.stringify(data) }),

    // UPLOAD 
    uploadImage: async (file: File, fileName?: string) => {
        const reader = new FileReader();

        return new Promise<string>((resolve, reject) => {
            reader.onload = async () => {
                try {
                    const res = await request<{ fileName: string }>(
                        `/upload`,
                        {
                            method: "POST",
                            body: JSON.stringify({
                                fileName: fileName || file.name,
                                fileData: reader.result
                            })
                        }
                    );
                    resolve(res.fileName);
                }
                catch (err) {
                    reject(err);
                }
            };

            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }
};