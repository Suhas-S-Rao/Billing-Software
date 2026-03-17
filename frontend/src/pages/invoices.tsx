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
        if (!q) {
            return invoices;
        }
        return invoices.filter((invoice) => clientNameById.get(invoice.clientId)?.toLowerCase().includes(q) || invoice.status.toLowerCase().includes(q));
    }, [search, invoices]);

    const resetModal = () => {
        setIsInvoiceModalOpen(false);
        setSelectedInvoice(undefined);
        setReadonly(false);
    };

    return (
        <>
            <div className="bg-white rounded-lg border border-gray-200">
                <div className="flex gap-2 p-4 border-b border-gray-200 h-18">
                    <div className="relative flex-1">
                        <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                        <input
                            placeholder="Search clients by name, status ..."
                            className={`${classes.input} pl-10`}
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button onClick={() => setIsInvoiceModalOpen(true)} className={classes.primaryButton} >
                        <i className="ri-add-line pr-3 text-lg"></i>
                        <span className="text-sm font-medium">Create Invoice</span>
                    </button>
                </div>
                <div className="max-h-[500px] overflow-y-auto">
                    <table className="w-full text-sm">
                        <thead className="sticky top-0 bg-emerald-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">Client Name</th>
                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">Invoice Id</th>
                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">Invoice Date</th>
                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">Invoice Status</th>
                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">Total</th>
                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">Balance</th>
                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredInvoice.length > 0 ? (
                                filteredInvoice.map(invoice => (
                                    <tr key={invoice.id} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 font-medium text-gray-800">
                                            {clientNameById.get(invoice.clientId)}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 text-center">
                                            {invoice.id}
                                        </td>
                                        <td className="px-6 py-4text-gray-600 text-center">
                                            {invoice.invoiceDate.toLocaleDateString('en-GB')}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${invoice.status === "Paid" ? "bg-emerald-500 text-white" : "bg-gray-200 text-gray-600"}`} >
                                                {invoice.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4text-gray-600 text-center">
                                            ₹{numberFormat(invoice.total)}
                                        </td>
                                        <td className="px-6 py-4text-gray-600 text-center">
                                            ₹{numberFormat(invoice.balance)}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex justify-center gap-2 items-center">
                                                <button onClick={() => { setSelectedInvoice(invoice); setReadonly(true); setIsInvoiceModalOpen(true) }} className="p-2 rounded-md hover:bg-gray-100 text-gray-600 cursor-pointer">
                                                    <i className="ri-eye-line text-lg"></i>
                                                </button>
                                                <button onClick={() => { setSelectedInvoice(invoice); setIsInvoiceModalOpen(true) }} className="p-2 rounded-md hover:bg-blue-50 text-blue-600 cursor-pointer">
                                                    <i className="ri-edit-line text-lg"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-5 text-center text-gray-500 text-sm">
                                        {invoices.length === 0
                                            ? "No invoice found"
                                            : "No results match your search"}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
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