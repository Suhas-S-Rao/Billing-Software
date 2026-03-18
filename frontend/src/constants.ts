import type { ChartColorNames, DashboardData, FAQ, HelpGuides, InvoiceData, InvoiceStatus, Page, PaymentMode, Status } from "./types";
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


export const invoicesTemp: InvoiceData[] = [
    {
        id: "inv-001",
        number: "INV-001",
        date: new Date("2026-03-01"),
        dueDate: new Date("2026-03-10"),
        clientId: "24bbdae8-9123-4dfc-b7b0-56737ace8419",
        status: "Paid",
        items: [
            {
                id: "item-1",
                serviceName: "Audit Filing",
                quantity: 1,
                price: 5000,
                discountType: "₹",
                discount: 500,
                taxableAmt: 4500,
                cgst: 9,
                sgst: 9,
                igst: 0,
                taxAmt: 810,
                total: 5310
            }
        ],
        payments: [
            {
                id: "pay-1",
                mode: "UPI",
                amount: 5310,
                date: new Date("2026-03-02")
            }
        ],
        total: 5310,
        balance: 0,
        sgst: 405,
        cgst: 405,
        igst: 0,
        amountPaid: 5310,
        taxableAmt: 4500
    },

    {
        id: "inv-002",
        number: "INV-002",
        date: new Date("2026-03-02"),
        dueDate: new Date("2026-03-12"),
        clientId: "32c456d2-7bf4-4a84-8ff3-04b7c22287ed",
        status: "Partial",
        items: [
            {
                id: "item-1",
                serviceName: "GST Filing",
                quantity: 2,
                price: 2000,
                discountType: "%",
                discount: 10,
                taxableAmt: 3600,
                cgst: 9,
                sgst: 9,
                igst: 0,
                taxAmt: 648,
                total: 4248
            },
            {
                id: "item-2",
                serviceName: "Consultation",
                quantity: 1,
                price: 1500,
                discountType: "₹",
                discount: 0,
                taxableAmt: 1500,
                cgst: 9,
                sgst: 9,
                igst: 0,
                taxAmt: 270,
                total: 1770
            }
        ],
        payments: [
            {
                id: "pay-1",
                mode: "Cash",
                amount: 3000,
                date: new Date("2026-03-03")
            }
        ],
        total: 6018,
        balance: 3018,
        sgst: 459,
        cgst: 459,
        igst: 0,
        amountPaid: 3000,
        taxableAmt: 5100
    },

    {
        id: "inv-003",
        number: "INV-003",
        date: new Date("2026-03-03"),
        dueDate: new Date("2026-03-13"),
        clientId: "6558622e-27ef-4e18-adbf-906b555ee913",
        status: "Draft",
        items: [
            {
                id: "item-1",
                serviceName: "ITR Filing",
                quantity: 1,
                price: 2500,
                discountType: "₹",
                discount: 200,
                taxableAmt: 2300,
                cgst: 9,
                sgst: 9,
                igst: 0,
                taxAmt: 414,
                total: 2714
            }
        ],
        payments: [],
        total: 2714,
        balance: 2714,
        sgst: 207,
        cgst: 207,
        igst: 0,
        amountPaid: 0,
        taxableAmt: 2300
    },

    {
        id: "inv-004",
        number: "INV-004",
        date: new Date("2026-03-04"),
        dueDate: new Date("2026-03-14"),
        clientId: "888217f3-c75a-40af-964a-f10326b67cd1",
        status: "Paid",
        items: [
            {
                id: "item-1",
                serviceName: "TDS Filing",
                quantity: 3,
                price: 1200,
                discountType: "%",
                discount: 5,
                taxableAmt: 3420,
                cgst: 9,
                sgst: 9,
                igst: 0,
                taxAmt: 615.6,
                total: 4035.6
            }
        ],
        payments: [
            {
                id: "pay-1",
                mode: "Bank Transfer",
                amount: 4035.6,
                date: new Date("2026-03-05")
            }
        ],
        total: 4035.6,
        balance: 0,
        sgst: 307.8,
        cgst: 307.8,
        igst: 0,
        amountPaid: 4035.6,
        taxableAmt: 3420
    },

    {
        id: "inv-005",
        number: "INV-005",
        date: new Date("2026-03-05"),
        dueDate: new Date("2026-03-15"),
        clientId: "89239fd9-478c-489d-b875-42f69ad8a7ae",
        status: "Overdue",
        items: [
            {
                id: "item-1",
                serviceName: "Company Registration",
                quantity: 1,
                price: 10000,
                discountType: "₹",
                discount: 1000,
                taxableAmt: 9000,
                cgst: 9,
                sgst: 9,
                igst: 0,
                taxAmt: 1620,
                total: 10620
            }
        ],
        payments: [
            {
                id: "pay-1",
                mode: "Cheque",
                amount: 2000,
                date: new Date("2026-03-06")
            }
        ],
        total: 10620,
        balance: 8620,
        sgst: 810,
        cgst: 810,
        igst: 0,
        amountPaid: 2000,
        taxableAmt: 9000
    },

    {
        id: "inv-006",
        number: "INV-006",
        date: new Date("2026-03-06"),
        dueDate: new Date("2026-03-16"),
        clientId: "9c6b6d95-3390-44b8-963d-70d8529f3630",
        status: "Cancelled",
        items: [
            {
                id: "item-1",
                serviceName: "Audit Support",
                quantity: 2,
                price: 3000,
                discountType: "%",
                discount: 0,
                taxableAmt: 6000,
                cgst: 9,
                sgst: 9,
                igst: 0,
                taxAmt: 1080,
                total: 7080
            }
        ],
        payments: [],
        total: 7080,
        balance: 7080,
        sgst: 540,
        cgst: 540,
        igst: 0,
        amountPaid: 0,
        taxableAmt: 6000
    },

    {
        id: "inv-007",
        number: "INV-007",
        date: new Date("2026-03-07"),
        dueDate: new Date("2026-03-17"),
        clientId: "a8ef2905-a760-4185-8bb5-b7f6d5fb4d5d",
        status: "Paid",
        items: [
            {
                id: "item-1",
                serviceName: "Consultation",
                quantity: 2,
                price: 1000,
                discountType: "₹",
                discount: 100,
                taxableAmt: 1900,
                cgst: 9,
                sgst: 9,
                igst: 0,
                taxAmt: 342,
                total: 2242
            }
        ],
        payments: [
            {
                id: "pay-1",
                mode: "Card",
                amount: 2242,
                date: new Date("2026-03-08")
            }
        ],
        total: 2242,
        balance: 0,
        sgst: 171,
        cgst: 171,
        igst: 0,
        amountPaid: 2242,
        taxableAmt: 1900
    },

    {
        id: "inv-008",
        number: "INV-008",
        date: new Date("2026-03-08"),
        dueDate: new Date("2026-03-18"),
        clientId: "b148f53e-452f-4c3d-89f6-c6f46dc648dc",
        status: "Partial",
        items: [
            {
                id: "item-1",
                serviceName: "GST Filing",
                quantity: 1,
                price: 2000,
                discountType: "%",
                discount: 0,
                taxableAmt: 2000,
                cgst: 9,
                sgst: 9,
                igst: 0,
                taxAmt: 360,
                total: 2360
            }
        ],
        payments: [
            {
                id: "pay-1",
                mode: "UPI",
                amount: 1000,
                date: new Date("2026-03-09")
            }
        ],
        total: 2360,
        balance: 1360,
        sgst: 180,
        cgst: 180,
        igst: 0,
        amountPaid: 1000,
        taxableAmt: 2000
    },

    {
        id: "inv-009",
        number: "INV-009",
        date: new Date("2026-03-09"),
        dueDate: new Date("2026-03-19"),
        clientId: "e30948db-4521-4e66-a42a-ac8afe20d6ac",
        status: "Paid",
        items: [
            {
                id: "item-1",
                serviceName: "ITR Filing",
                quantity: 2,
                price: 2500,
                discountType: "%",
                discount: 10,
                taxableAmt: 4500,
                cgst: 9,
                sgst: 9,
                igst: 0,
                taxAmt: 810,
                total: 5310
            }
        ],
        payments: [
            {
                id: "pay-1",
                mode: "Bank Transfer",
                amount: 5310,
                date: new Date("2026-03-10")
            }
        ],
        total: 5310,
        balance: 0,
        sgst: 405,
        cgst: 405,
        igst: 0,
        amountPaid: 5310,
        taxableAmt: 4500
    },

    {
        id: "inv-010",
        number: "INV-010",
        date: new Date("2026-03-10"),
        dueDate: new Date("2026-03-20"),
        clientId: "fa0e1596-a1e8-4fb8-97a4-9a9ec928fda2",
        status: "Draft",
        items: [
            {
                id: "item-1",
                serviceName: "Audit",
                quantity: 1,
                price: 8000,
                discountType: "₹",
                discount: 500,
                taxableAmt: 7500,
                cgst: 9,
                sgst: 9,
                igst: 0,
                taxAmt: 1350,
                total: 8850
            }
        ],
        payments: [],
        total: 8850,
        balance: 8850,
        sgst: 675,
        cgst: 675,
        igst: 0,
        amountPaid: 0,
        taxableAmt: 7500
    }
];
const now = new Date();

const monthlyRevenue = invoicesTemp
    .filter(
        x =>
            x.date.getMonth() === now.getMonth() &&
            x.date.getFullYear() === now.getFullYear()
    )
    .reduce((sum, x) => sum + x.payments.length, 0);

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
            value: invoicesTemp.length.toString(),
            icon: "ri-file-list-line",
            color: "purple"
        },
        {
            title: "Pending Payments",
            value: "₹" + invoicesTemp.reduce((sum, x) => sum + x.payments.length, 0).toLocaleString('en-IN'),
            icon: "ri-time-line",
            color: "amber"
        },
        {
            title: "Monthly Income",
            value: "₹" + monthlyRevenue.toLocaleString("en-IN"),
            icon: "ri-money-rupee-circle-line",
            color: "teal"
        }
    ]
}
export const classes = {
    primaryButton: "bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium cursor-pointer items-center flex disabled:cursor-default disabled:bg-gray-50",
    secondaryButton: "px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-50 disabled:cursor-default disabled:bg-gray-50",
    input: "w-full px-1 py-1 lg:px-2 lg:py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-offset-0 disabled:focus:ring-0 disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-default",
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

export const invoiceStatusOptions: { id: string, value: InvoiceStatus }[] = [
    { id: "Draft", value: "Draft", },
    { id: "Paid", value: "Paid", },
    { id: "Partial", value: "Partial", },
    { id: "Overdue", value: "Overdue", },
    { id: "Cancelled", value: "Cancelled" }
];
export const paymentOptions: { id: string, value: PaymentMode }[] = [
    { id: "Cash", value: "Cash" },
    { id: "UPI", value: "UPI" },
    { id: "BankTransfer", value: "Bank Transfer" },
    { id: "Card", value: "Card" },
    { id: "Cheque", value: "Cheque" }
]