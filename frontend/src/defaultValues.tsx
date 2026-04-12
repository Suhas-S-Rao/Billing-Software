import type { ClientData, InvoiceData, InvoiceItem, Payment, ResetLoginData, ServiceData } from "./types";

export const defaultClientData: ClientData = {
    id: "",
    name: "",
    phone: "",
    email: "",
    pan: "",
    gstin: "",
    address: "",
    notes: "",
    status: "Active",
};

export const defaultServiceData: ServiceData = {
    id: "",
    name: "",
    description: "",
    price: 0,
    status: "Active",
    sgst: 0,
    cgst: 0,
    igst: 0,
};

export const defaultInvoiceItem: InvoiceItem = {
    id: "",
    serviceName: "",
    description: "",
    quantity: 1,
    price: 0,
    discountType: "PERCENT",
    discount: 0,
    taxableAmt: 0,
    cgst: 0,
    sgst: 0,
    igst: 0,
    taxAmt: 0,
    total: 0,
};

export const defaultInvoiceData: InvoiceData = {
    id: "",
    number: "",
    date: new Date(),
    dueDate: undefined,
    clientId: "",
    items: [],
    status: "Draft",
    payments: [],
    total: 0,
    balance: 0,
    sgst: 0,
    cgst: 0,
    igst: 0,
    amountPaid: 0,
    taxableAmt: 0,
};

export const defaultPayment: Payment = {
    id: "",
    mode: "Cash",
    amount: 0,
    date: new Date(),
    notes: "",
};

export const defaultConfirmationModalData = {
    isOpen: false,
    message: "",
    header: "",
    buttons: [],
};

export const defaultRestLoginData:ResetLoginData = {
    currentUsername: "",
    currentPassword: "",
    newUsername: "",
    newPassword: "",
    rememberUsername: false,
};
