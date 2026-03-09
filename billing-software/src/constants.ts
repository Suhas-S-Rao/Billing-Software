import { type ClientData, type DashboardData, type Page, type ServiceData } from "./types";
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
        name: "Payments",
        icon: "ri-money-rupee-circle-line",
        tagLine: "Track and record payments"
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
            value: "0",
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

export const clientsDataTemp: ClientData[] = [
    {
        id: "1",
        name: "ABC Traders",
        phone: "9876543210",
        email: "contact@abctraders.com",
        pan: "ABCDE1234F",
        gstin: "29ABCDE1234F1Z5",
        address: "12 MG Road\nLashkar Mohalla\nMysuru - 570001",
        notes: "GST filing client\nMonthly returns required",
        status: "Active"
    },
    {
        id: "2",
        name: "Sri Lakshmi Enterprises",
        phone: "9845123456",
        email: "info@lakshmienterprises.com",
        pan: "AAAPL5678K",
        gstin: "29AAAPL5678K1Z2",
        address: "45 Sayyaji Rao Road\nDevaraja Mohalla\nMysuru - 570004",
        notes: "Handles export business\nNeeds quarterly audit",
        status: "Active"
    },
    {
        id: "3",
        name: "Green Valley Foods",
        phone: "9988776655",
        email: "admin@greenvalleyfoods.com",
        pan: "BBBGV2345L",
        gstin: "29BBBGV2345L1Z9",
        address: "78 Kuvempunagar\n2nd Stage\nMysuru - 570023",
        notes: "IT return pending\nVerify purchase invoices",
        status: "Inactive"
    },
    {
        id: "4",
        name: "Shree Ganesh Agencies",
        phone: "9845001122",
        email: "sales@ganeshagencies.com",
        pan: "AAASG8765Q",
        gstin: "29AAASG8765Q1Z7",
        address: "14 Saraswathipuram\n1st MainMysuru - 570009",
        notes: "Client prefers email communication\nSend monthly reports",
        status: "Active"
    },
    {
        id: "5",
        name: "Sunrise Hardware",
        phone: "9900112233",
        email: "support@sunrisehardware.com",
        pan: "BBBSH3456P",
        gstin: "29BBBSH3456P1Z3",
        address: "99 Industrial Area\nMetagalli\nMysuru - 570016",
        notes: "New client\nGST registration completed",
        status: "Active"
    },
    {
        id: "6",
        name: "Royal Textiles",
        phone: "9845098765",
        email: "contact@royaltextiles.com",
        pan: "AAART6789M",
        gstin: "29AAART6789M1Z6",
        address: "21 KT Street\nNazarbad\nMysuru - 570010",
        notes: "Annual audit scheduled\nCheck stock valuation",
        status: "Inactive"
    },
    {
        id: "7",
        name: "Blue Sky Technologies",
        phone: "9000123456",
        email: "hello@blueskytech.com",
        pan: "BBBBS1234H",
        gstin: "29BBBBS1234H1Z1",
        address: "IT Park\nHebbal Industrial Area\nMysuru - 570027",
        notes: "Handles software exports\nVerify foreign transactions",
        status: "Active"
    },
    {
        id: "8",
        name: "City Medical Supplies",
        phone: "9988001122",
        email: "sales@citymedical.com",
        pan: "AAACM5555K",
        gstin: "29AAACM5555K1Z8",
        address: "34 Kalidasa Road\nJayalakshmipuram\nMysuru - 570012",
        notes: "Pharma distributor\nMaintain compliance",
        status: "Active"
    },
    {
        id: "9",
        name: "Golden Bakery",
        phone: "9876001234",
        email: "goldenbakery@gmail.com",
        pan: "AAAGB9988N",
        gstin: "29AAAGB9988N1Z5",
        address: "67 Chamaraja Double Road\nChamarajapuram\nMysuru - 570005",
        notes: "Small business client\nMonthly billing",
        status: "Inactive"
    },
    {
        id: "10",
        name: "Mysore Furniture Mart",
        phone: "9123456780",
        email: "furniture@mysoremart.com",
        pan: "BBBFM2222L",
        gstin: "29BBBFM2222L1Z4",
        address: "88 Bannimantap\nRing Road\nMysuru - 570015",
        notes: "Large inventory business\nNeeds stock audit",
        status: "Active"
    },

    {
        id: "11",
        name: "Ocean Logistics",
        phone: "9012345678",
        email: "ops@oceanlogistics.com",
        pan: "AAOOL1122J",
        gstin: "29AAOOL1122J1Z2",
        address: "Port Road\nIndustrial Layout\nMangaluru - 575001",
        notes: "Transport operator\nTDS verification needed",
        status: "Active"
    },
    {
        id: "12",
        name: "Urban Builders",
        phone: "9988997766",
        email: "admin@urbanbuilders.com",
        pan: "AAAUB4455D",
        gstin: "29AAAUB4455D1Z6",
        address: "Construction Hub\nVijayanagar\nMysuru - 570017",
        notes: "Project based accounting\nReview contracts",
        status: "Active"
    },
    {
        id: "13",
        name: "Farm Fresh Organics",
        phone: "9845111199",
        email: "organic@farmfresh.com",
        pan: "BBFFO6666R",
        gstin: "29BBFFO6666R1Z1",
        address: "Village Road\nHunsur Taluk\nMysuru District",
        notes: "Agriculture supplier\nSeasonal billing",
        status: "Inactive"
    },
    {
        id: "14",
        name: "TechNova Solutions",
        phone: "9877004455",
        email: "contact@technova.com",
        pan: "AAATN9999C",
        gstin: "29AAATN9999C1Z7",
        address: "Startup Hub\nHebbal\nMysuru - 570026",
        notes: "Startup client\nIncome tax filing yearly",
        status: "Active"
    },
    {
        id: "15",
        name: "Sri Durga Traders",
        phone: "9845123499",
        email: "durga@traders.com",
        pan: "AAASD7777G",
        gstin: "29AAASD7777G1Z3",
        address: "Market Street\nKR Circle\nMysuru - 570001",
        notes: "Retail business\nCash transactions high",
        status: "Active"
    },

    {
        id: "16",
        name: "Global Export House",
        phone: "9988773344",
        email: "exports@globalhouse.com",
        pan: "AAAGE2222H",
        gstin: "29AAAGE2222H1Z8",
        address: "Export Zone\nIndustrial Estate\nMysuru",
        notes: "Export invoices\nCheck forex entries",
        status: "Active"
    },
    {
        id: "17",
        name: "City Motors",
        phone: "9000129988",
        email: "service@citymotors.com",
        pan: "BBBCM1111P",
        gstin: "29BBBCM1111P1Z5",
        address: "Auto Nagar\nRing Road\nMysuru",
        notes: "Vehicle dealership\nGST audit yearly",
        status: "Inactive"
    },
    {
        id: "18",
        name: "Elite Fashion",
        phone: "9876112233",
        email: "fashion@elite.com",
        pan: "AAAFF3333L",
        gstin: "29AAAFF3333L1Z2",
        address: "Mall Road\nCommercial Complex\nMysuru",
        notes: "Retail clothing\nCheck purchase records",
        status: "Active"
    },
    {
        id: "19",
        name: "Prime Electronics",
        phone: "9123987654",
        email: "sales@primeelectronics.com",
        pan: "BBBPE4444Z",
        gstin: "29BBBPE4444Z1Z7",
        address: "Electronics Market\nDevaraja Mohalla\nMysuru",
        notes: "High turnover\nMonthly GST reconciliation",
        status: "Active"
    },
    {
        id: "20",
        name: "Shanti Pharma",
        phone: "9988778899",
        email: "admin@shantipharma.com",
        pan: "AAASP5555M",
        gstin: "29AAASP5555M1Z4",
        address: "Medical Street\nHospital Road\nMysuru",
        notes: "Drug distributor\nCheck compliance",
        status: "Inactive"
    },

    {
        id: "21",
        name: "Rapid Courier Services",
        phone: "9000112233",
        email: "info@rapidcourier.com",
        pan: "AAARC6666N",
        gstin: "29AAARC6666N1Z6",
        address: "Transport Nagar\nIndustrial Area\nMysuru",
        notes: "Courier network\nMonthly accounts review",
        status: "Active"
    },
    {
        id: "22",
        name: "Star Interiors",
        phone: "9876541122",
        email: "design@starinteriors.com",
        pan: "AAASI7777D",
        gstin: "29AAASI7777D1Z9",
        address: "Interior Design Hub\nGokulam\nMysuru",
        notes: "Project billing\nMaintain expense logs",
        status: "Active"
    },
    {
        id: "23",
        name: "Crystal Water Plant",
        phone: "9988123456",
        email: "plant@crystalwater.com",
        pan: "BBBWP8888K",
        gstin: "29BBBWP8888K1Z1",
        address: "Industrial Estate\nHootagalli\nMysuru",
        notes: "Manufacturing unit\nGST monthly filing",
        status: "Inactive"
    },
    {
        id: "24",
        name: "Smart Retail Store",
        phone: "9845012345",
        email: "store@smartretail.com",
        pan: "AAASR9999R",
        gstin: "29AAASR9999R1Z3",
        address: "Shopping Complex\nVV Mohalla\nMysuru",
        notes: "POS billing integration\nInventory audit",
        status: "Active"
    },
    {
        id: "25",
        name: "Royal Event Planners",
        phone: "9876500011",
        email: "events@royalevents.com",
        pan: "AAARE1010F",
        gstin: "29AAARE1010F1Z8",
        address: "Event Plaza\nJayalakshmipuram\nMysuru",
        notes: "Seasonal business\nCheck event contracts",
        status: "Active"
    }
];

export const servicesDataTemp:ServiceData[] = [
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