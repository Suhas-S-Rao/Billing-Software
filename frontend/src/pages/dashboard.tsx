import { useEffect, useState } from "react";
import Card from "../components/card";
import SectionHeader from "../components/sectionHeader";
import { useData } from "../context/dataContext";
import { numberFormat } from "../helper";

const Dashboard = () => {
    const { clients, invoices } = useData();
    const [tileValueData, setTileValueData] = useState<Record<string, string | number>>({});
    useEffect(() => {
        const dataValue = {
            totalClients: 0,
            activeClients: 0,
            inactiveClients: 0,
            cashPayment: 0,
            upiPayment: 0,
            bankTransferPayment: 0,
            chequePayment: 0,
            totalRevenue: 0,
            paidAmountRevenue: 0,
            pendingAmountRevenue: 0,
            totalInvoice: 0,
            paidInvoice: 0,
            partiallyPaidInvoice: 0,
            overdueInvoice: 0,
            cancelledInvoice: 0,
            draftInvoice: 0,
            totalTax: 0,
            sgstTax: 0,
            cgstTax: 0,
            igstTax: 0,
        };
        invoices.forEach((invoice) => {
            dataValue.cashPayment += invoice.payments?.reduce((s, p) => (p.mode === "Cash" ? s + p.amount : s), 0) || 0;
            dataValue.upiPayment += invoice.payments?.reduce((s, p) => (p.mode === "UPI" ? s + p.amount : s), 0) || 0;
            dataValue.bankTransferPayment += invoice.payments?.reduce((s, p) => (p.mode === "BankTransfer" ? s + p.amount : s), 0) || 0;
            dataValue.chequePayment += invoice.payments?.reduce((s, p) => (p.mode === "Cheque" ? s + p.amount : s), 0) || 0;
            if (invoice.status === "Cancelled") {
                dataValue.cancelledInvoice++;
            } else {
                dataValue.totalRevenue += invoice.total;
                dataValue.paidAmountRevenue += invoice.amountPaid;
                dataValue.pendingAmountRevenue += invoice.balance;
                dataValue.sgstTax += invoice.sgst;
                dataValue.cgstTax += invoice.cgst;
                dataValue.igstTax += invoice.igst;
                if (invoice.status === "Paid") {
                    dataValue.paidInvoice++;
                } else if (invoice.status === "Overdue") {
                    dataValue.overdueInvoice++;
                } else if (invoice.status === "Draft") {
                    dataValue.draftInvoice++;
                } else {
                    dataValue.partiallyPaidInvoice++;
                }
            }
            dataValue.totalInvoice++;
        });
        dataValue.totalTax = dataValue.sgstTax + dataValue.cgstTax + dataValue.igstTax;
        clients.forEach((client) => {
            dataValue.totalClients++;
            if (client.status === "Active") {
                dataValue.activeClients++;
            } else if (client.status === "Inactive") {
                dataValue.inactiveClients++;
            }
        });
        setTileValueData(dataValue);
    }, [clients, invoices]);
    const tiles = [
        {
            header: "Client",
            tileList: [
                {
                    title: "Total Clients",
                    value: numberFormat(tileValueData.totalClients, 0) ?? 0,
                    subtitle: "All registered clients",
                    icon: "ri-user-line",
                    colorClass: "bg-emerald-100 text-emerald-600",
                },
                {
                    title: "Active Clients",
                    value: numberFormat(tileValueData.activeClients, 0) ?? 0,
                    subtitle: "Clients with invoices",
                    icon: "ri-user-follow-line",
                    colorClass: "bg-green-100 text-green-600",
                },
                {
                    title: "Inactive Clients",
                    value: numberFormat(tileValueData.inactiveClients, 0) ?? 0,
                    subtitle: "No recent activity",
                    icon: "ri-user-unfollow-line",
                    colorClass: "bg-gray-100 text-gray-600",
                },
            ],
        },
        {
            header: "Revenue",
            tileList: [
                {
                    title: "Total Revenue",
                    value: "₹" + numberFormat(tileValueData.totalRevenue),
                    subtitle: "Overall billed amount",
                    icon: "ri-line-chart-line",
                    colorClass: "bg-teal-100 text-teal-600",
                },
                {
                    title: "Paid Amount",
                    value: "₹" + numberFormat(tileValueData.paidAmountRevenue),
                    subtitle: "Collected payments",
                    icon: "ri-checkbox-circle-line",
                    colorClass: "bg-green-100 text-green-600",
                },
                {
                    title: "Pending Amount",
                    value: "₹" + numberFormat(tileValueData.pendingAmountRevenue),
                    subtitle: "Yet to be received",
                    icon: "ri-time-line",
                    colorClass: "bg-amber-100 text-amber-600",
                },
            ],
        },
        {
            header: "Payment",
            tileList: [
                {
                    title: "Cash Payments",
                    value: "₹" + numberFormat(tileValueData.cashPayment),
                    subtitle: "Received via cash",
                    icon: "ri-money-rupee-circle-line",
                    colorClass: "bg-green-100 text-green-900",
                },
                {
                    title: "UPI Payments",
                    value: "₹" + numberFormat(tileValueData.upiPayment),
                    subtitle: "Received via UPI",
                    icon: "ri-smartphone-line",
                    colorClass: "bg-purple-100 text-purple-600",
                },
                {
                    title: "Bank Transfer",
                    value: "₹" + numberFormat(tileValueData.bankTransferPayment),
                    subtitle: "Direct bank payments",
                    icon: "ri-bank-line",
                    colorClass: "bg-blue-100 text-blue-600",
                },
                {
                    title: "Cheque Payments",
                    value: "₹" + numberFormat(tileValueData.chequePayment),
                    subtitle: "Cheque received",
                    icon: "ri-file-paper-2-line",
                    colorClass: "bg-yellow-100 text-yellow-600",
                },
            ],
        },
        {
            header: "Invoice",
            tileList: [
                {
                    title: "Total Invoices",
                    value: numberFormat(tileValueData.totalInvoice, 0) ?? 0,
                    subtitle: "All generated invoices",
                    icon: "ri-file-list-line",
                    colorClass: "bg-purple-100 text-purple-600",
                },
                {
                    title: "Fully Paid",
                    value: numberFormat(tileValueData.paidInvoice, 0) ?? 0,
                    subtitle: "Completed payments",
                    icon: "ri-checkbox-circle-fill",
                    colorClass: "bg-green-100 text-green-600",
                },
                {
                    title: "Partially Paid",
                    value: numberFormat(tileValueData.partiallyPaidInvoice, 0) ?? 0,
                    subtitle: "Partially settled",
                    icon: "ri-loader-2-line",
                    colorClass: "bg-yellow-100 text-yellow-600",
                },
                {
                    title: "Overdue",
                    value: numberFormat(tileValueData.overdueInvoice, 0) ?? 0,
                    subtitle: "Past due date",
                    icon: "ri-error-warning-line",
                    colorClass: "bg-red-100 text-red-600",
                },
                {
                    title: "Cancelled",
                    value: numberFormat(tileValueData.cancelledInvoice, 0) ?? 0,
                    subtitle: "Voided invoices",
                    icon: "ri-close-circle-line",
                    colorClass: "bg-gray-100 text-gray-600",
                },
                {
                    title: "Draft",
                    value: numberFormat(tileValueData.draftInvoice, 0) ?? 0,
                    subtitle: "Not finalized",
                    icon: "ri-file-edit-line",
                    colorClass: "bg-indigo-100 text-indigo-600",
                },
            ],
        },
        {
            header: "Tax",
            tileList: [
                {
                    title: "Total Tax",
                    value: "₹" + numberFormat(tileValueData.totalTax, 2),
                    subtitle: "Overall tax collected",
                    icon: "ri-money-rupee-circle-line",
                    colorClass: "bg-emerald-100 text-emerald-600",
                },
                {
                    title: "SGST",
                    value: "₹" + numberFormat(tileValueData.sgstTax, 2),
                    subtitle: "State GST",
                    icon: "ri-map-pin-line",
                    colorClass: "bg-blue-100 text-blue-600",
                },
                {
                    title: "CGST",
                    value: "₹" + numberFormat(tileValueData.cgstTax, 2),
                    subtitle: "Central GST",
                    icon: "ri-building-line",
                    colorClass: "bg-indigo-100 text-indigo-600",
                },
                {
                    title: "IGST",
                    value: "₹" + numberFormat(tileValueData.igstTax, 2),
                    subtitle: "Integrated GST",
                    icon: "ri-exchange-line",
                    colorClass: "bg-purple-100 text-purple-600",
                },
            ],
        },
    ];
    return (
        <div className="space-y-4 md:space-y-5 xl:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 items-between gap-6">
                {tiles.map((tile) => {
                    return (
                        <div key={tile.header} className="bg-white rounded-lg shadow-lg">
                            <SectionHeader header={tile.header} />
                            <div className="p-6 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                {tile.tileList.map((t) => {
                                    return <Card key={t.title} {...t} />;
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Dashboard;
