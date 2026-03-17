import type { ClientData, InvoiceData, InvoiceItem, ServiceData } from "./types";

export const defaultClientData: ClientData = {
    id: "",
    name: "",
    phone: "",
    email: "",
    pan: "",
    gstin: "",
    address: "",
    notes: "",
    status: "Active"
}


export const defaultServiceData: ServiceData = {
    id: "",
    name: "",
    description: "",
    price: 0,
    status: "Active"
};

export const defaultInvoiceItem: InvoiceItem = {
    id: "",
    serviceName: "",
    description: undefined,
    price: 0,
    quantity: 1,
    tax: 0,
    amount: 0
};

export const defaultInvoiceData: InvoiceData = {
    id: "",
    invoiceNumber: "",
    invoiceDate: new Date(),
    dueDate: new Date(),
    clientId: "",
    items: [],
    subtotal: 0,
    discountType: "%",
    discount: 0,
    total: 0,
    amountPaid: 0,
    balance: 0,
    status: "Draft",
    payments: undefined,
    notes: ""
};