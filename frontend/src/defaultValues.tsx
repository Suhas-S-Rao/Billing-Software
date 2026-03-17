import type { ClientData, CompanySettings, InvoiceData, InvoiceItem, PrintSettings, ServiceData } from "./types";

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

export const defaultSettings: CompanySettings = {
    companyName: "Auditor Billing Solutions",
    address: "123 Business Street, Mumbai, Maharashtra 400001",
    phone: "+91 98765 43210",
    email: "info@auditorbilling.com",
    gstin: "27XXXXX1234X1ZX",
    pan: "XXXXX1234X",
    logo: "./vite.svg"    
};

export const defaultPrintSettings: PrintSettings = {
    id:"",
    paperSize: "A4",
    paperWidth:210,
    paperHeight:297,
    marginTop: 10,
    marginBottom: 10,
    marginLeft: 10,
    marginRight: 10,
    showHeader: true,
    showAddress: true,
    showPhone: true,
    showEmail: true,
    showLogo: true,
    logoSize: "Small",
    logoPosition: "Left",
    titlePosition: "Center",
    showClientDetails: true,
    showClientAddress: true,
    showClientPhone: true,
    showClientEmail: true,
    showFooter: true,
    footerText: "",
    showSignature: false,
    signature: "",
    showPageNumber: true
};