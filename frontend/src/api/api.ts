import { BASE_URL } from "../constants";
import { useLoader } from "../hooks/useLoader";
import { useToast } from "../hooks/useToast";
import type { ClientData, CompanySettings, InvoiceData, PrintSettings, SendEmail, ServiceData } from "../types";

export const useApi = () => {
    const toast = useToast();
    const loader = useLoader();

    const request = async <T>(url: string, toasterId: string, message?: { successMsg?: string; failureMsg?: string }, options?: RequestInit): Promise<T | undefined> => {
        try {
            loader.show(toasterId);

            const res = await fetch(`${BASE_URL}${url}`, {
                headers: {
                    "Content-Type": "application/json",
                    ...(options?.headers || {}),
                },
                ...options,
            });

            if (!res.ok) {
                const errorText = await res.text();
                throw new Error(errorText || "API Error");
            }
            if (message && message.successMsg) {
                toast.showToast(message.successMsg, "success");
            }
            return await res.json();
        } catch (err: any) {
            if (message && message.failureMsg) {
                toast.showToast(message.failureMsg, "error");
            }
            throw err;
        } finally {
            loader.hide(toasterId);
        }
    };

    return {
        // CLIENTS
        getClients: () => request<ClientData[]>("/clients", "Loading Clients", { failureMsg: "Failed to fetch client. Please restart or reload the application." }),

        createClient: (data: ClientData) => request<ClientData>("/clients", "Creating Client", { successMsg: "New client created", failureMsg: "Failed to create client. Please try after some time." }, { method: "POST", body: JSON.stringify(data) }),

        updateClient: (data: ClientData) => request<ClientData>(`/clients/${data.id}`, "Updating Client", { successMsg: "Client data updated", failureMsg: "Failed to update client. Please try after some time." }, { method: "PUT", body: JSON.stringify(data) }),

        // SERVICES
        getServices: () => request<ServiceData[]>("/services", "Loading Services", { failureMsg: "Failed to fetch services. Please restart or reload the application." }),

        createService: (data: ServiceData) => request<ServiceData>("/services", "Creating Service", { successMsg: "Service data updated", failureMsg: "Failed to create service. Please try after some time." }, { method: "POST", body: JSON.stringify(data) }),

        updateService: (data: ServiceData) => request<ServiceData>(`/services/${data.id}`, "Updating Service", { successMsg: "Service data updated", failureMsg: "Failed to update service. Please try after some time." }, { method: "PUT", body: JSON.stringify(data) }),

        // SETTINGS
        getPrintSettings: () => request<PrintSettings[]>("/settings/printSettings", "Getting Print Settings", { failureMsg: "Failed to fetch print preference. Please restart or reload the application." }),

        updatePrintSettings: (data: PrintSettings) => request<PrintSettings>(`/settings/printSettings/${data.id}`, "Updating Print Settings", { successMsg: "Print preference updated", failureMsg: "Failed to update print preference. Please try after some time." }, { method: "PUT", body: JSON.stringify(data) }),

        getCompanySettings: () => request<CompanySettings>("/settings/companySettings", "Getting Company Settings", { failureMsg: "Failed to fetch company details. Please restart or reload the application." }),

        updateCompanySettings: (data: CompanySettings) => request<CompanySettings>(`/settings/companySettings`, "Updating Company Settings", { successMsg: "Company data updated", failureMsg: "Failed to update companydata. Please try after some time." }, { method: "PUT", body: JSON.stringify(data) }),

        // INVOICES
        getInvoices: () => request<InvoiceData[]>("/invoices", "Getting Invoices", { failureMsg: "Failed to fetch invoices. Please restart or reload the application." }),

        createInvoice: (data: InvoiceData) => request<InvoiceData>("/invoices", "Creating Invoice", { successMsg: "New invoice created", failureMsg: "Failed to create invoice. Please try after some time." }, { method: "POST", body: JSON.stringify(data) }),

        updateInvoice: (data: InvoiceData) => request<InvoiceData>(`/invoices/${data.id}`, "Updating Invoice", { successMsg: "Invoice updated", failureMsg: "Failed to update invoice. Please try after some time." }, { method: "PUT", body: JSON.stringify(data) }),
       
        // SUPPORT
        sendEmail: (data:SendEmail)=> request<SendEmail>("/support/sendSupportEmail", "Sending Email", { successMsg: "Email Sent", failureMsg: "Failed to send message. Please try again." }, { method: "POST", body: JSON.stringify(data) } ),

        // UPLOAD
        uploadImage: async (file: File, fileName?: string) => {
            loader.show("Prepare Upload");
            const reader = new FileReader();

            return new Promise<string>((resolve, reject) => {
                reader.onload = async () => {
                    try {
                        const res = await request<{ fileName: string }>(
                            `/upload`,
                            "Uploading Image",
                            {},
                            {
                                method: "POST",
                                body: JSON.stringify({
                                    fileName: fileName || file.name,
                                    fileData: reader.result,
                                }),
                            },
                        );
                        resolve(res?.fileName ?? "");
                    } catch (err) {
                        reject(err);
                        throw err;
                    } finally {
                        loader.hide("Prepare Upload");
                    }
                };

                reader.onerror = (err) => {
                    loader.hide();
                    reject(err);
                    throw err;
                };

                reader.readAsDataURL(file);
            });
        },
    };
};
