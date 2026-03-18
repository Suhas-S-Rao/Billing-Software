import { useMemo, useState } from "react";
import { classes, invoicesTemp } from "../constants";
import InvoiceModal from "../modals/invoice";
import type { InvoiceData } from "../types";
import { useData } from "../context/dataContext";
import { numberFormat } from "../helper";

const Invoices = () => {
    const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
    const [invoices, setInvoices] = useState<InvoiceData[]>(invoicesTemp);
    const [selectedInvoice, setSelectedInvoice] = useState<InvoiceData | undefined>();
    const [readonly, setReadonly] = useState(false);
    const [search, setSearch] = useState("");

    const { clients } = useData();

    const onSave = (invoice: InvoiceData) => {
        if (!invoice.id) {
            setInvoices(prev => [
                ...prev,
                { ...invoice, id: crypto.randomUUID() }
            ]);
        }
        else {
            setInvoices(prev =>
                prev.map(x => (x.id === invoice.id ? invoice : x))
            );
        }
    };

    const clientNameById = new Map(clients.map(x => [x.id ?? "", x.name]));

    const filteredInvoice = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return invoices;

        return invoices.filter((invoice) =>
            clientNameById.get(invoice.clientId)?.toLowerCase().includes(q) ||
            invoice.status.toLowerCase().includes(q)
        );
    }, [search, invoices, clients]);

    const resetModal = () => {
        setIsInvoiceModalOpen(false);
        setSelectedInvoice(undefined);
        setReadonly(false);
    };

    return (
        <>
            <div className="bg-white rounded-lg border border-gray-200">
                {/* Filters */}
                <div className="flex items-center gap-2 md:gap-3 xl:gap-4 p-3 md:p-4 xl:p-5 border-b border-gray-200 min-h-[56px] md:min-h-[64px]">
                    <div className="relative flex-1">
                        <i className="ri-search-line absolute left-2 md:left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                        <input
                            placeholder="Search by client name or status..."
                            className={`${classes.input} pl-8 md:pl-10 h-8 md:h-9 xl:h-10 text-xs md:text-sm xl:text-base`}
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={() => setIsInvoiceModalOpen(true)}
                        className={`${classes.primaryButton} flex items-center px-3 md:px-4 xl:px-5 py-1.5 md:py-2`}
                    >
                        <i className="ri-add-line pr-1 md:pr-2 xl:pr-3 text-base md:text-lg"></i>
                        <span className="text-xs md:text-sm xl:text-base font-medium whitespace-nowrap">
                            Create Invoice
                        </span>
                    </button>
                </div>
                {/* Table */}
                <div className="max-h-[500px] md:max-h-[650px] xl:max-h-[750px] overflow-auto">
                    <div className="min-w-[900px]">
                        <table className="w-full text-xs md:text-sm xl:text-base">
                            {/* Header */}
                            <thead className="sticky top-0 bg-emerald-50 border-b border-gray-200 z-10">
                                <tr>
                                    <th className={`${classes.columnHeader} w-[20%]`}>Client</th>
                                    <th className={`${classes.columnHeader} w-[15%]`}>Invoice #</th>
                                    <th className={`${classes.columnHeader} w-[15%]`}>Date</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>Status</th>
                                    <th className={`${classes.columnHeader} w-[15%]`}>Total</th>
                                    <th className={`${classes.columnHeader} w-[15%]`}>Balance</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>Actions</th>
                                </tr>
                            </thead>
                            {/* Body */}
                            <tbody className="divide-y divide-gray-100">
                                {filteredInvoice.length > 0 ? (
                                    filteredInvoice.map(invoice => (
                                        <tr key={invoice.id} className="hover:bg-gray-50 transition">
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3 font-medium text-gray-800">
                                                {clientNameById.get(invoice.clientId) || "-"}
                                            </td>
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3 text-center text-gray-600">
                                                {invoice.id}
                                            </td>
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3 text-center text-gray-600">
                                                {invoice.date.toLocaleDateString("en-GB")}
                                            </td>
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3 text-center">
                                                <span className={`px-2 md:px-2.5 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs xl:text-sm font-semibold ${invoice.status === "Paid" ? "bg-emerald-500 text-white" : "bg-gray-200 text-gray-600"}`}>
                                                    {invoice.status}
                                                </span>
                                            </td>
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3 text-center text-gray-600">
                                                ₹{numberFormat(invoice.total)}
                                            </td>
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3 text-center text-gray-600">
                                                ₹{numberFormat(invoice.balance)}
                                            </td>
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3">
                                                <div className="flex justify-center gap-1 md:gap-2 items-center">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedInvoice(invoice);
                                                            setReadonly(true);
                                                            setIsInvoiceModalOpen(true);
                                                        }}
                                                        className="p-1.5 md:p-2 rounded-md hover:bg-gray-100 text-gray-600 cursor-pointer"
                                                    >
                                                        <i className="ri-eye-line text-base md:text-lg"></i>
                                                    </button>
                                                    <button
                                                        onClick={() => {
                                                            setSelectedInvoice(invoice);
                                                            setIsInvoiceModalOpen(true);
                                                        }}
                                                        className="p-1.5 md:p-2 rounded-md hover:bg-blue-50 text-blue-600 cursor-pointer"
                                                    >
                                                        <i className="ri-edit-line text-base md:text-lg"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="px-4 md:px-6 py-4 md:py-5 text-center text-gray-500 text-xs md:text-sm xl:text-base">
                                            {invoices.length === 0 ? "No invoices found" : "No results match your search"}
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>
                    </div>
                </div>
            </div>
            {/* Modal */}
            <InvoiceModal
                isOpen={isInvoiceModalOpen}
                onClose={resetModal}
                onSave={onSave}
                invoiceData={selectedInvoice}
                readonly={readonly}
            />
        </>
    );
};

export default Invoices;