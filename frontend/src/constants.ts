import type { ChartColorNames, DashboardData, FAQ, HelpGuides, InvoiceStatus, Page, PaymentMode, Status } from "./types";
export const pages: Page[] = [
    {
        name: "Dashboard",
        icon: "ri-dashboard-line",
        tagLine: "Welcome back! Here's your business overview"
    },
    {
        name: "Clients",
        icon: "ri-user-line",
        tagLine: "Manage your client database"
    },
    {
        name: "Services",
        icon: "ri-service-line",
        tagLine: "Manage your service offerings"
    },
    {
        name: "Invoices",
        icon: "ri-file-list-line",
        tagLine: "Create and manage invoices"
    },
    {
        name: "Reports",
        icon: "ri-bar-chart-line",
        tagLine: "View business insights and analytics"
    },
    {
        name: "Settings",
        icon: "ri-settings-3-line",
        tagLine: "Manage company details and system settings"
    },
    {
        name: "Support",
        icon: "ri-customer-service-line",
        tagLine: "Get help and contact support"
    }
];

export const dashboardData: DashboardData = {
    tiles: [
        {
            title: "Total Clients",
            value: "0",
            icon: "ri-user-line",
            color: "emerald"
        },
        {
            title: "Total Invoices",
            value: "0",
            icon: "ri-file-list-line",
            color: "purple"
        },
        {
            title: "Pending Payments",
            value: "₹0" ,
            icon: "ri-time-line",
            color: "amber"
        },
        {
            title: "Monthly Income",
            value: "₹0",
            icon: "ri-money-rupee-circle-line",
            color: "teal"
        }
    ]
}

export const classes = {
    primaryButton: "bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium cursor-pointer items-center flex disabled:cursor-default disabled:bg-gray-50",
    secondaryButton: "px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-50 disabled:cursor-default disabled:bg-gray-50",
    dangerButton: "bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium cursor-pointer items-center flex disabled:cursor-default disabled:bg-gray-50",
    input: "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-offset-0 disabled:focus:ring-0 disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-default",
    modalFooter: "flex justify-end gap-3 p-4 border-t border-gray-200 bg-emerald-50 rounded-b-xl",
    modalHeader: "p-4 border-b border-gray-200 flex items-center justify-between sticky top-0 h-16 bg-emerald-50 rounded-t-xl",
    label: "block text-sm font-medium text-black mb-1 disabled:text-gray-500",
    columnHeader: "px-3 md:px-4 xl:px-6 py-2 md:py-3 text-center font-semibold text-gray-600 uppercase"
}

export const chartColors: Record<ChartColorNames, string> = {
    navyBlue: "#1E3A8A",
    royalBlue: "#2563EB",
    skyBlue: "#0284C7",
    cyan: "#0891B2",
    teal: "#0D9488",
    emerald: "#059669",
    amber: "#D97706",
    orange: "#EA580C",
    rose: "#E11D48",
    pink: "#DB2777",
    violet: "#7C3AED",
    indigo: "#4338CA"
};

export const STATUS: Status[] = ["All", "Active", "Inactive"];
export const INVOICE_STATUS: InvoiceStatus[] = ["Draft", "Paid", "Partial", "Overdue", "Cancelled"];

export const helpGuides: HelpGuides[] = [
    {
        id: "invoice",
        title: "Create Invoice",
        description: "Generate professional invoices for your clients.",
        steps: [
            {
                title: "Open Invoices Page",
                description: "Navigate to the Invoices section from the sidebar."
            },
            {
                title: "Click Create Invoice",
                description: "Click the Create Invoice button to open the invoice form."
            },
            {
                title: "Select Client",
                description: "Choose the client you want to bill."
            },
            {
                title: "Add Services",
                description: "Add services, quantity, and price for the invoice."
            },
            {
                title: "Save Invoice",
                description: "Click Save to generate the invoice."
            }
        ]
    },
    {
        id: "clients",
        title: "Manage Clients",
        description: "Add and manage client information for billing.",
        steps: [
            {
                title: "Open Clients Page",
                description: "Go to the Clients section from the sidebar."
            },
            {
                title: "Add Client",
                description: "Click Add Client to create a new client."
            },
            {
                title: "Enter Client Details",
                description: "Provide client name, contact details, and address."
            },
            {
                title: "Save Client",
                description: "Click Save to store the client information."
            }
        ]
    },
    {
        id: "services",
        title: "Add Services",
        description: "Create and manage services offered to clients.",
        steps: [
            {
                title: "Open Services Page",
                description: "Navigate to the Services section."
            },
            {
                title: "Click Add Service",
                description: "Click Add Service to create a new service."
            },
            {
                title: "Enter Service Details",
                description: "Provide service name, description, and price."
            },
            {
                title: "Save Service",
                description: "Save the service for future invoices."
            }
        ]
    },
    {
        id: "reports",
        title: "View Reports",
        description: "Analyze business performance using reports.",
        steps: [
            {
                title: "Open Reports Page",
                description: "Navigate to the Reports section."
            },
            {
                title: "Select Report Type",
                description: "Choose the report you want to view."
            },
            {
                title: "Filter Data",
                description: "Apply filters like date range or client."
            },
            {
                title: "Analyze Results",
                description: "View charts and statistics to understand your business performance."
            }
        ]
    }
];

export const faqs: FAQ[] = [
    {
        question: "How do I create an invoice?",
        answer: "Go to the Invoices page and click 'Create Invoice'. Select a client, add services, and save the invoice."
    },
    {
        question: "Can I edit an invoice after saving it?",
        answer: "Yes. Open the invoice and click the edit option to modify the details before sending it to the client."
    },
    {
        question: "Can I delete an invoice?",
        answer: "Yes. You can delete invoices from the invoice list page. Deleted invoices cannot be recovered."
    },
    {
        question: "How do I add a new client?",
        answer: "Navigate to the Clients page and click 'Add Client'. Enter the client details and save."
    },
    {
        question: "How do I add services for billing?",
        answer: "Go to the Services page and click 'Add Service'. Enter the service name and price."
    },
    {
        question: "Can I edit or remove a service?",
        answer: "Yes. Services can be edited or deleted from the Services page."
    },
    {
        question: "How can I download an invoice?",
        answer: "Open the invoice and click the download option to export it as a PDF."
    },
    {
        question: "Can I send invoices to clients by email?",
        answer: "Yes. After creating an invoice you can share or send it directly to your client."
    },
    {
        question: "How do I track paid and unpaid invoices?",
        answer: "Invoice status shows whether an invoice is paid, pending, or overdue."
    },
    {
        question: "Can I generate reports?",
        answer: "Yes. The Reports page provides insights about revenue, invoices, and client activity."
    },
    {
        question: "Can I edit company details?",
        answer: "Yes. Go to Settings to update company name, address, and contact information."
    },
    {
        question: "Is my billing data secure?",
        answer: "Yes. All billing data is stored securely and only accessible to authorized users."
    },
    {
        question: "Can I customize invoice details?",
        answer: "Yes. You can customize invoice items, descriptions, quantities, and prices."
    },
    {
        question: "How do I contact support?",
        answer: "You can contact support using the contact form on the Support page."
    },
    {
        question: "What should I do if I find a bug?",
        answer: "Please report the issue through the support form so our team can investigate and resolve it."
    }
];

export const invoiceStatusColor: Record<InvoiceStatus, string> = {
    Draft: "bg-gray-500 text-white",
    Paid: "bg-emerald-500 text-white",
    Partial: "bg-orange-500 text-white",
    Overdue: "bg-purple-500 text-white",
    Cancelled: "bg-red-500 text-white"
};
export const paymentOptions: { id: string, value: PaymentMode }[] = [
    { id: "Cash", value: "Cash" },
    { id: "UPI", value: "UPI" },
    { id: "BankTransfer", value: "BankTransfer" },
    { id: "Card", value: "Card" },
    { id: "Cheque", value: "Cheque" }
]

export const BASE_URL: string = "http://localhost:5000";
export const BASE_IMAGE_URL: string = BASE_URL + "/uploads/";