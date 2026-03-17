import type { ClientData, CompanySettings, PrintSettings, ServiceData } from "../types";

export const BASE_URL = "http://localhost:5000";

export const api = {
    getClients: async () => {
        const res = await fetch(`${BASE_URL}/clients`);
        return res.json();
    },

    createClient: async (data: ClientData) => {
        const res = await fetch(`${BASE_URL}/clients`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
        return res.json();
    },

    updateClient: async (data: ClientData) => {
        const res = await fetch(`${BASE_URL}/clients/${data.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
        return res.json();
    },

    getServices: async () => {
        const res = await fetch(`${BASE_URL}/services`);
        return res.json();
    },

    createService: async (data: ServiceData) => {
        const res = await fetch(`${BASE_URL}/services`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
        return res.json();
    },

    updateService: async (data: ServiceData) => {
        const res = await fetch(`${BASE_URL}/services/${data.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
        return res.json();
    },

    getPrintSettings: async () => {
        const res = await fetch(`${BASE_URL}/settings/printSettings`);
        return res.json();
    },

    updatePrintSettings: async (data: PrintSettings) => {
        const res = await fetch(`${BASE_URL}/settings/printSettings/${data.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
        return res.json();
    },

    getCompanySettings: async () => {
        const res = await fetch(`${BASE_URL}/settings/companySettings`);
        return res.json();
    },

    updateCompanySettings: async (data: CompanySettings) => {
        const res = await fetch(`${BASE_URL}/settings/companySettings`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
        return res.json();
    },

    uploadImage: async (file: File, fileName?: string) => {
        const reader = new FileReader();
        return new Promise<string>((resolve, reject) => {
            reader.onload = async () => {
                try {
                    const res = await fetch(`${BASE_URL}/upload`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            fileName: fileName || file.name,
                            fileData: reader.result
                        })
                    });
                    const data = await res.json();
                    resolve(data.fileName);
                } 
                catch (err) {
                    reject(err);
                }
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    },
};