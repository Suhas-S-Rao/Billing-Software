import type { ChartColorNames, DashboardData, FAQ, HelpGuides, InvoiceData, Page,  ServiceData, Status } from "./types";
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

export const servicesDataTemp: ServiceData[] = [
    {
        id: "1",
        name: "GST Filing",
        description: "Monthly GST return filing\nIncludes GSTR-1 and GSTR-3B",
        price: 1500,
        status: "Active"
    },
    {
        id: "2",
        name: "Income Tax Return",
        description: "ITR filing for individuals\nIncludes verification",
        price: 1200,
        status: "Active"
    },
    {
        id: "3",
        name: "Audit",
        description: "Financial audit\nBalance sheet verification",
        price: 8000,
        status: "Inactive"
    }
]

export const invoicesTemp: InvoiceData[] = [
    {
        id: "inv1",
        invoiceNumber: "INV-001",
        invoiceDate: new Date("2026-01-01"),
        dueDate: new Date("2026-03-10"),
        clientId: "02ed1b14-54ca-4473-adbb-99bc76dca1b9",
        items: [
            { id: "1", serviceName: "Website Design", price: 15000, quantity: 1, tax: 18, amount: 17700 }
        ],
        subtotal: 15000,
        discountType: "%",
        discount: 0,
        total: 17700,
        amountPaid: 5000,
        balance: 12700,
        status: "Partial",
        payments: undefined,
        notes: ""
    },

    {
        id: "inv2",
        invoiceNumber: "INV-002",
        invoiceDate: new Date("2026-02-02"),
        dueDate: new Date("2026-03-12"),
        clientId: "1cf1e3fb-ef08-4556-b3cb-151b3b44b09e",
        items: [
            { id: "1", serviceName: "Logo Design", price: 5000, quantity: 1, tax: 18, amount: 5900 },
            { id: "2", serviceName: "Brand Guide", price: 4000, quantity: 1, tax: 18, amount: 4720 }
        ],
        subtotal: 9000,
        discountType: "₹",
        discount: 1000,
        total: 10020,
        amountPaid: 10020,
        balance: 0,
        status: "Paid",
        payments: undefined,
        notes: ""
    },

    {
        id: "inv3",
        invoiceNumber: "INV-003",
        invoiceDate: new Date("2026-03-03"),
        dueDate: new Date("2026-03-13"),
        clientId: "3",
        items: [
            { id: "1", serviceName: "Mobile App UI", price: 12000, quantity: 1, tax: 18, amount: 14160 },
            { id: "2", serviceName: "UX Research", price: 8000, quantity: 1, tax: 18, amount: 9440 },
            { id: "3", serviceName: "Wireframing", price: 3000, quantity: 1, tax: 18, amount: 3540 }
        ],
        subtotal: 23000,
        discountType: "%",
        discount: 5,
        total: 25773,
        amountPaid: 10000,
        balance: 15773,
        status: "Partial",
        notes: ""
    },

    {
        id: "inv4",
        invoiceNumber: "INV-004",
        invoiceDate: new Date("2026-03-04"),
        dueDate: new Date("2026-03-14"),
        clientId: "4",
        items: [
            { id: "1", serviceName: "Hosting Setup", price: 2000, quantity: 1, tax: 18, amount: 2360 },
            { id: "2", serviceName: "Domain Setup", price: 1000, quantity: 1, tax: 18, amount: 1180 }
        ],
        subtotal: 3000,
        discountType: "%",
        discount: 0,
        total: 3540,
        amountPaid: 0,
        balance: 3540,
        status: "Sent",
        notes: ""
    },

    {
        id: "inv5",
        invoiceNumber: "INV-005",
        invoiceDate: new Date("2026-03-05"),
        dueDate: new Date("2026-03-15"),
        clientId: "5",
        items: [
            { id: "1", serviceName: "SEO Audit", price: 7000, quantity: 1, tax: 18, amount: 8260 }
        ],
        subtotal: 7000,
        discountType: "₹",
        discount: 500,
        total: 7670,
        amountPaid: 0,
        balance: 7670,
        status: "Overdue",
        notes: ""
    },

    {
        id: "inv6",
        invoiceNumber: "INV-006",
        invoiceDate: new Date("2026-03-06"),
        dueDate: new Date("2026-03-16"),
        clientId: "1",
        items: [
            { id: "1", serviceName: "Backend API", price: 15000, quantity: 1, tax: 18, amount: 17700 },
            { id: "2", serviceName: "Database Design", price: 6000, quantity: 1, tax: 18, amount: 7080 },
            { id: "3", serviceName: "Authentication Module", price: 5000, quantity: 1, tax: 18, amount: 5900 },
            { id: "4", serviceName: "Admin Panel", price: 8000, quantity: 1, tax: 18, amount: 9440 }
        ],
        subtotal: 34000,
        discountType: "%",
        discount: 10,
        total: 36108,
        amountPaid: 20000,
        balance: 16108,
        status: "Partial",
        notes: ""
    },

    {
        id: "inv7",
        invoiceNumber: "INV-007",
        invoiceDate: new Date("2026-03-07"),
        dueDate: new Date("2026-03-17"),
        clientId: "2",
        items: [
            { id: "1", serviceName: "Landing Page", price: 4000, quantity: 1, tax: 18, amount: 4720 },
            { id: "2", serviceName: "Contact Form", price: 1500, quantity: 1, tax: 18, amount: 1770 }
        ],
        subtotal: 5500,
        discountType: "%",
        discount: 0,
        total: 6490,
        amountPaid: 0,
        balance: 6490,
        status: "Draft",
        notes: ""
    },

    {
        id: "inv8",
        invoiceNumber: "INV-008",
        invoiceDate: new Date("2026-03-08"),
        dueDate: new Date("2026-03-18"),
        clientId: "3",
        items: [
            { id: "1", serviceName: "Maintenance", price: 3000, quantity: 2, tax: 18, amount: 7080 }
        ],
        subtotal: 6000,
        discountType: "₹",
        discount: 0,
        total: 7080,
        amountPaid: 7080,
        balance: 0,
        status: "Paid",
        payments: undefined,
        notes: ""
    },

    {
        id: "inv9",
        invoiceNumber: "INV-009",
        invoiceDate: new Date("2026-03-09"),
        dueDate: new Date("2026-03-19"),
        clientId: "4",
        items: [
            { id: "1", serviceName: "UI Improvements", price: 5000, quantity: 1, tax: 18, amount: 5900 },
            { id: "2", serviceName: "Performance Optimization", price: 7000, quantity: 1, tax: 18, amount: 8260 },
            { id: "3", serviceName: "Bug Fixing", price: 3000, quantity: 1, tax: 18, amount: 3540 },
            { id: "4", serviceName: "Security Patch", price: 2000, quantity: 1, tax: 18, amount: 2360 },
            { id: "5", serviceName: "Code Refactor", price: 4000, quantity: 1, tax: 18, amount: 4720 }
        ],
        subtotal: 21000,
        discountType: "%",
        discount: 5,
        total: 23541,
        amountPaid: 0,
        balance: 23541,
        status: "Sent",
        notes: ""
    },

    {
        id: "inv10",
        invoiceNumber: "INV-010",
        invoiceDate: new Date("2026-03-10"),
        dueDate: new Date("2026-03-20"),
        clientId: "5",
        items: [
            { id: "1", serviceName: "Consultation", price: 2000, quantity: 2, tax: 18, amount: 4720 }
        ],
        subtotal: 4000,
        discountType: "%",
        discount: 0,
        total: 4720,
        amountPaid: 0,
        balance: 4720,
        status: "Cancelled",
        notes: ""
    }
];
const now = new Date();

const monthlyRevenue = invoicesTemp
    .filter(
        x =>
            x.invoiceDate.getMonth() === now.getMonth() &&
            x.invoiceDate.getFullYear() === now.getFullYear()
    )
    .reduce((sum, x) => sum + x.total, 0);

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
            value: "₹" + invoicesTemp.reduce((sum, x) => sum + x.balance, 0).toLocaleString('en-IN'),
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
    input: "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-offset-0 disabled:focus:ring-0 disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-default",
    modalFooter: "flex justify-end gap-3 p-4 border-t border-gray-200 bg-emerald-50 rounded-b-xl",
    modalHeader: "p-4 border-b border-gray-200 flex items-center justify-between sticky top-0 h-16 bg-emerald-50 rounded-t-xl",
    label: "block text-sm font-medium text-black mb-1 disabled:text-gray-500",
    columnHeader: "px-6 py-3 text-center font-semibold text-gray-600 uppercase"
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
