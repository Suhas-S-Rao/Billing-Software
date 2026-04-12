import { useCallback, useEffect, useRef, useState } from "react";
import DateInput from "../components/inputs/dateInput";
import NumberInput from "../components/inputs/numberInput";
import SearchableSelect from "../components/inputs/searchableSelect";
import TextInput from "../components/inputs/textInput";
import { classes, invoiceStatusColor, paymentOptions } from "../constants";
import { useData } from "../context/dataContext";
import { defaultConfirmationModalData, defaultInvoiceData, defaultInvoiceItem, defaultPayment } from "../defaultValues";
import { numberFormat } from "../helper";
import type { ConfirmModalProps, InvoiceData, InvoiceItem, InvoiceModalProps, InvoiceStatus, Payment } from "../types";
import ConfirmModal from "./confirmation";

const InvoiceModal = ({ isOpen, onClose, onSave, invoiceData, readonly = false }: InvoiceModalProps) => {
    const [data, setData] = useState<InvoiceData>(defaultInvoiceData);
    const { clients, services } = useData();
    const paymentsRef = useRef<HTMLDivElement | null>(null);
    const itemsRef = useRef<HTMLDivElement | null>(null);
    const [confirmationModalData, setConfirmationModalData] = useState<ConfirmModalProps>(defaultConfirmationModalData);

    useEffect(() => {
        const container = paymentsRef.current;
        if (container) {
            container.scrollTo({
                left: container.scrollWidth,
                behavior: "smooth",
            });
        }
    }, [data.payments]);

    const serviceOptions = services.map((s) => ({
        id: s.id || "",
        value: s.name,
    }));

    const clientOptions = clients.map((x) => ({
        id: x.id || "",
        value: x.name,
    }));

    useEffect(() => {
        if (!isOpen) return;
        if (invoiceData) {
            setData({
                ...invoiceData,
                items: [...invoiceData.items],
            });
        } else {
            setData({
                ...defaultInvoiceData,
                items: [{ ...defaultInvoiceItem, id: crypto.randomUUID() }],
            });
        }
    }, [isOpen]);

    const addItem = useCallback(() => {
        setData((prev) => ({
            ...prev,
            items: [...prev.items, { ...defaultInvoiceItem, id: crypto.randomUUID() }],
        }));
        const container = itemsRef.current;
        if (container) {
            container.scrollTo({
                top: container.scrollHeight,
                behavior: "smooth",
            });
        }
    }, []);

    const removeItem = (id: string) => {
        setData((prev) => {
            const round = (n: number) => Math.round(n * 100) / 100;
            const items = prev.items.filter((item) => item.id !== id);
            const totals = items.reduce(
                (acc, item) => {
                    acc.taxableAmt += item.taxableAmt;
                    acc.total += item.total;
                    acc.sgst += round(item.taxableAmt * (item.sgst / 100));
                    acc.cgst += round(item.taxableAmt * (item.cgst / 100));
                    acc.igst += round(item.taxableAmt * (item.igst / 100));
                    return acc;
                },
                { taxableAmt: 0, total: 0, sgst: 0, cgst: 0, igst: 0 },
            );

            return { ...prev, ...totals, items };
        });
    };

    const updateItem = useCallback((id: string, field: keyof InvoiceItem, value: string | number) => {
        setData((prev) => {
            const totalAmt = { taxableAmt: 0, total: 0, sgst: 0, cgst: 0, igst: 0, balance: 0 };
            const round = (n: number) => Math.round(n * 100) / 100;

            const updatedItems = prev.items.map((item) => {
                if (item.id !== id) {
                    totalAmt.taxableAmt += item.taxableAmt;
                    totalAmt.total += item.total;
                    totalAmt.sgst += round(item.taxableAmt * (item.sgst / 100));
                    totalAmt.cgst += round(item.taxableAmt * (item.cgst / 100));
                    totalAmt.igst += round(item.taxableAmt * (item.igst / 100));
                    return item;
                }
                if (field === "serviceName" || field === "description") {
                    totalAmt.taxableAmt += item.taxableAmt;
                    totalAmt.total += item.total;
                    totalAmt.sgst += round(item.taxableAmt * (item.sgst / 100));
                    totalAmt.cgst += round(item.taxableAmt * (item.cgst / 100));
                    totalAmt.igst += round(item.taxableAmt * (item.igst / 100));
                    return { ...item, [field]: value };
                }

                const formatedValue = field !== "discountType" ? (typeof value === "string" && value.endsWith(".0") ? Number(value) : Math.max(0, round(Number(value) || 0))) : value;
                const updatedItem = { ...item, [field]: formatedValue };
                const amount = updatedItem.quantity * updatedItem.price;
                const discountAmt = updatedItem.discountType === "PERCENT" ? round((amount * updatedItem.discount) / 100) : updatedItem.discount;
                const taxableAmt = round(Math.max(0, amount - discountAmt));
                const sgst = round((taxableAmt * updatedItem.sgst) / 100);
                const cgst = round((taxableAmt * updatedItem.cgst) / 100);
                const igst = round((taxableAmt * updatedItem.igst) / 100);
                const taxAmt = round(sgst + cgst + igst);
                const total = round(taxableAmt + taxAmt);

                totalAmt.taxableAmt += taxableAmt;
                totalAmt.total += total;
                totalAmt.sgst += sgst;
                totalAmt.cgst += cgst;
                totalAmt.igst += igst;

                return { ...updatedItem, taxableAmt, taxAmt, total };
            });
            totalAmt.balance = totalAmt.total - prev.amountPaid;
            return {
                ...prev,
                ...totalAmt,
                items: updatedItems,
            };
        });
    }, []);

    const updateInvoice = (name: string, value: string | Date) => {
        setData((prev) => {
            let parsedValue: string | Date = value;
            if (name === "date" || name === "dueDate") {
                parsedValue = value instanceof Date ? value : new Date(value);
            }
            return { ...prev, [name]: parsedValue };
        });
    };

    const updatePayment = (id: string, field: keyof Payment, value: string | number | Date) => {
        setData((prev) => {
            const updatedPayments = prev.payments.map((pay) => (pay.id === id ? { ...pay, [field]: value } : pay));
            const round = (n: number) => Math.round(n * 100) / 100;
            const amountPaid = round(
                updatedPayments.reduce((sum, pay) => {
                    return sum + (Number(pay.amount) || 0);
                }, 0),
            );
            const balance = round(prev.total - amountPaid);
            return {
                ...prev,
                payments: updatedPayments,
                amountPaid,
                balance,
            };
        });
    };

    const addPayment = () => {
        setData((prev) => ({
            ...prev,
            payments: [...prev.payments, { ...defaultPayment, id: crypto.randomUUID() }],
        }));
    };

    const removePayment = (id: string) => {
        setData((prev) => {
            const payments = prev.payments.filter((pay) => pay.id !== id);
            const round = (n: number) => Math.round(n * 100) / 100;
            const amountPaid = round(payments.reduce((sum, pay) => sum + (Number(pay.amount) || 0), 0));
            const balance = round(prev.total - amountPaid);
            return {
                ...prev,
                payments,
                amountPaid,
                balance,
            };
        });
    };

    const scrollByCard = (dir: string) => {
        const container = paymentsRef.current;
        if (!container) return;

        const cardWidth = 250 + 16;

        container.scrollBy({
            left: dir === "left" ? -cardWidth : cardWidth,
            behavior: "smooth",
        });
    };

    const showError = (message: string) => {
        setConfirmationModalData({
            isOpen: true,
            header: "Error",
            message,
            buttons: [
                {
                    label: "OK",
                    variant: "primary",
                    onClick: () => setConfirmationModalData(defaultConfirmationModalData),
                },
            ],
        });
    };

    const onSaveClick = (state: InvoiceStatus | "") => {
        if (!data.clientId) {
            return showError("Client cannot be empty");
        }
        if (data.items.some((x) => x.serviceName.trim() === "")) {
            return showError("Service Name cannot be empty");
        }
        if (data.payments.some((x) => x.amount === 0)) {
            return showError("Payment cannot be empty");
        }
        const invoiceDataToSave = {
            ...data,
            items: data.items.map((i) => ({ ...i })),
            payments: data.payments.map((p) => ({ ...p })),
        };
        const today = new Date();
        if (state === "Draft" || state === "Cancelled") {
            invoiceDataToSave.status = state;
        } else if (invoiceDataToSave.amountPaid === 0) {
            invoiceDataToSave.status = "Unpaid";
        } else if (invoiceDataToSave.balance === 0) {
            invoiceDataToSave.status = "Paid";
        } else if (invoiceDataToSave.dueDate && invoiceDataToSave.balance > 0 && new Date(invoiceDataToSave.dueDate) < today) {
            invoiceDataToSave.status = "Overdue";
        } else if (invoiceDataToSave.balance > 0) {
            invoiceDataToSave.status = "Partial";
        }
        onSave(invoiceDataToSave);
        onClose();
    };

    if (!isOpen) {
        return null;
    }

    return (
        <>
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 h-[100vh] mt-12">
                <div className="bg-white rounded-xl w-full max-w-[90vw] shadow-lg flex flex-col h-[90vh]">
                    <div className={classes.modalHeader}>
                        <h2 className="text-2xl font-bold text-gray-900">{invoiceData === undefined ? "Create Invoice" : readonly ? "Invoice Details" : "Edit Invoice"}</h2>
                    </div>
                    <div className="m-6 flex-1 flex flex-col min-h-0 gap-4">
                        <div className="grid grid-cols-8 gap-4">
                            <div className="grid grid-cols-3 gap-4 col-span-7 h-full">
                                <SearchableSelect label="Client" required={true} options={clientOptions} value={data.clientId} placeholder="Select client..." searchable={true} disabled={readonly} onChange={(value) => updateInvoice("clientId", value)} />
                                <DateInput label="Invoice Date" required={true} value={new Date(data.date)} onChange={(val) => updateInvoice("date", val)} disabled={readonly} />
                                <DateInput label="Due Date" required={true} value={data.dueDate ? new Date(data.dueDate) : undefined} onChange={(val) => updateInvoice("dueDate", val)} disabled={readonly} />
                            </div>
                            <div className="h-full">
                                <label className={classes.label}>Status</label>
                                <div className={`rounded-full max-h-full p-2 text-center font-bold ${invoiceStatusColor[data.status]}`}>{data.status}</div>
                            </div>
                        </div>
                        <div ref={itemsRef} className="flex flex-col justify-between border rounded-lg flex-1 min-h-0 overflow-y-auto">
                            <table className="w-full text-sm rounded-lg overflow-y-auto">
                                <thead className="sticky top-0 bg-gray-100 z-10">
                                    <tr>
                                        <th className={classes.columnHeader}>#</th>
                                        <th className={`${classes.columnHeader} w-[25%]`}>
                                            Service <span className="text-red-500">*</span>
                                        </th>
                                        <th className={`${classes.columnHeader} w-[20%]`}>Description</th>
                                        <th className={`${classes.columnHeader} w-[5%]`}>Qty</th>
                                        <th className={`${classes.columnHeader} w-[8%]`}>Price</th>
                                        <th className={`${classes.columnHeader} w-[10%]`}>Discount</th>
                                        <th className={`${classes.columnHeader} w-[6%]`}>Taxable Amt</th>
                                        <th className={`${classes.columnHeader} w-[12%]`}>
                                            <div className="text-center">
                                                <div className="mb-2">Tax %</div>
                                                <div className="grid grid-cols-3 text-xs">
                                                    <span>SGST</span>
                                                    <span>CGST</span>
                                                    <span>IGST</span>
                                                </div>
                                            </div>
                                        </th>
                                        <th className={`${classes.columnHeader} w-[8%]`}>Tax Amt</th>
                                        <th className={`${classes.columnHeader} w-[8%]`}>Subtotal</th>
                                        {!readonly && <th className="p-2"></th>}
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.items.map((item, i) => (
                                        <tr key={item.id} className="border-t hover:bg-gray-50">
                                            <td className="p-2 text-center">{i + 1}</td>
                                            <td className="p-2">
                                                <div className="grid grid-cols-3 gap-2">
                                                    {!readonly && (
                                                        <div className="col-span-1">
                                                            <SearchableSelect
                                                                options={serviceOptions}
                                                                value={item.serviceName || undefined}
                                                                onChange={(id) => {
                                                                    const s = services.find((x) => x.id === id);
                                                                    if (!s) return;
                                                                    updateItem(item.id, "serviceName", s.name);
                                                                    updateItem(item.id, "price", s.price);
                                                                    updateItem(item.id, "description", s.description);
                                                                    updateItem(item.id, "sgst", s.sgst);
                                                                    updateItem(item.id, "cgst", s.cgst);
                                                                    updateItem(item.id, "igst", s.igst);
                                                                }}
                                                                placeholder="Select"
                                                                disabled={readonly}
                                                                searchable={true}
                                                            />
                                                        </div>
                                                    )}
                                                    <div className={`${!readonly ? "col-span-2" : "col-span-3"}`}>
                                                        <TextInput
                                                            value={item.serviceName}
                                                            onChange={(value) => {
                                                                updateItem(item.id, "id", "");
                                                                updateItem(item.id, "serviceName", value);
                                                            }}
                                                            placeholder="Or add Custom service"
                                                            disabled={readonly}
                                                        />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-2">
                                                <TextInput value={item.description} onChange={(value) => updateItem(item.id, "description", value)} disabled={readonly} />
                                            </td>
                                            <td className="p-2">
                                                <NumberInput min={0} value={item.quantity} onChange={(value) => updateItem(item.id, "quantity", value)} disabled={readonly} />
                                            </td>
                                            <td className="p-2">
                                                <NumberInput min={0} value={item.price} onChange={(value) => updateItem(item.id, "price", value)} disabled={readonly} />
                                            </td>
                                            <td className="p-2">
                                                <div className="flex items-center gap-2">
                                                    <div className={`max-w-max h-full flex rounded-lg overflow-hidden border border-gray-300 shadow-sm ${readonly ? "pointer-events-none" : ""}`}>
                                                        <button type="button" className={`w-6 h-6 font-semibold cursor-pointer transition active:scale-95 ${item.discountType === "PERCENT" ? "bg-emerald-500 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-700"} `} onClick={() => updateItem(item.id, "discountType", "PERCENT")}>
                                                            %
                                                        </button>
                                                        <button type="button" className={`w-6 h-6 font-semibold cursor-pointer transition active:scale-95 ${item.discountType === "INR" ? "bg-emerald-500 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-700"}`} onClick={() => updateItem(item.id, "discountType", "INR")}>
                                                            ₹
                                                        </button>
                                                    </div>
                                                    <div className="flex-1">
                                                        <NumberInput min={0} max={item.discountType === "PERCENT" ? 100 : undefined} value={item.discount} onChange={(value) => updateItem(item.id, "discount", value)} disabled={readonly} />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-2 text-center">₹ {numberFormat(item.taxableAmt)}</td>
                                            <td className="p-2">
                                                <div className="grid grid-cols-3 gap-1">
                                                    <NumberInput min={0} value={item.sgst} onChange={(value) => updateItem(item.id, "sgst", value)} disabled={readonly} />
                                                    <NumberInput min={0} value={item.cgst} onChange={(value) => updateItem(item.id, "cgst", value)} disabled={readonly} />
                                                    <NumberInput min={0} value={item.igst} onChange={(value) => updateItem(item.id, "igst", value)} disabled={readonly} />
                                                </div>
                                            </td>
                                            <td className="p-2 text-center">₹ {numberFormat(item.taxAmt)}</td>
                                            <td className="p-2 text-center font-semibold pr-4">₹ {numberFormat(item.total)}</td>
                                            {!readonly && (
                                                <td className="text-center">
                                                    <button onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-600 cursor-pointer">
                                                        <i className="ri-delete-bin-fill text-lg mr-2"></i>
                                                    </button>
                                                </td>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {!readonly && (
                            <div className="flex gap-3">
                                <button onClick={addItem} className={classes.primaryButton}>
                                    <i className="ri-add-line"></i>Add Service
                                </button>
                                <button onClick={addPayment} className={classes.primaryButton}>
                                    <i className="ri-add-line"></i> Add Payment
                                </button>
                            </div>
                        )}
                    </div>
                    <div className={`flex ${data.payments.length > 0 ? "justify-between" : "justify-end"} gap-5 m-6 mt-0`}>
                        {data.payments.length > 0 && (
                            <div className="relative flex flex-1 h-max gap-4 py-4 px-8 bg-gray-50 rounded-xl border overflow-hidden">
                                <button onClick={() => scrollByCard("left")} className="absolute left-2 top-1/2 -translate-y-1/2 z-[50] bg-emerald-400 shadow-lg cursor-pointer rounded-full w-10 h-10 flex items-center justify-center hover:bg-emerald-200">
                                    <i className="ri-arrow-left-s-line text-3xl text-white"></i>
                                </button>

                                <button onClick={() => scrollByCard("right")} className="absolute right-2 top-1/2 -translate-y-1/2 z-[50] bg-emerald-400 shadow-lg cursor-pointer rounded-full w-10 h-10 flex items-center justify-center hover:bg-emerald-200">
                                    <i className="ri-arrow-right-s-line text-3xl text-white"></i>
                                </button>
                                <div ref={paymentsRef} className="flex gap-4 overflow-hidden scroll-smooth">
                                    {data.payments.map((pay) => (
                                        <div key={pay.id} className="flex flex-col gap-2 min-w-[250px] max-w-[250px] bg-white border rounded-xl p-3 shadow hover:shadow-md transition">
                                            <div className="flex gap-2">
                                                <SearchableSelect options={paymentOptions} value={pay.mode} onChange={(value) => updatePayment(pay.id, "mode", value)} disabled={readonly} />
                                                {!readonly && (
                                                    <button className="w-10 h-10 bg-red-500 text-white rounded-lg cursor-pointer" onClick={() => removePayment(pay.id)}>
                                                        <i className="ri-delete-bin-fill"></i>
                                                    </button>
                                                )}
                                            </div>
                                            <NumberInput value={pay.amount} min={0} onChange={(value) => updatePayment(pay.id, "amount", value)} disabled={readonly} />
                                            <DateInput value={new Date(pay.date)} onChange={(value) => updatePayment(pay.id, "date", value)} disabled={readonly} />
                                            <TextInput value={pay.notes || ""} placeholder="Notes" onChange={(value) => updatePayment(pay.id, "notes", value)} disabled={readonly} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        <div className="flex flex-col justify-end w-80 gap-2 text-mb p-4 bg-gray-50 rounded-xl border">
                            <div className="grid grid-cols-2 font-semibold items-center">
                                <span>Taxable Amount</span>
                                <span className="text-right">₹ {numberFormat(data.taxableAmt)}</span>
                            </div>
                            <div className="flex gap-1 flex-col text-sm">
                                <div className="grid grid-cols-2 items-center">
                                    <span>SGST</span>
                                    <span className="text-right">₹ {numberFormat(data.sgst)}</span>
                                </div>
                                <div className="grid grid-cols-2 items-center">
                                    <span>CGST</span>
                                    <span className="text-right">₹ {numberFormat(data.cgst)}</span>
                                </div>
                                <div className="grid grid-cols-2 items-center">
                                    <span>IGST</span>
                                    <span className="text-right">₹ {numberFormat(data.igst)}</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 font-semibold items-center">
                                <span>Total tax </span>
                                <span className="text-right">₹ {numberFormat(data.sgst + data.cgst + data.igst)}</span>
                            </div>
                            <div className="grid grid-cols-2 font-semibold items-center border-t-2 border-b-2 py-2">
                                <span>Total</span>
                                <span className="text-right">₹ {numberFormat(data.total)}</span>
                            </div>
                            <div className="grid grid-cols-2 items-center">
                                <span>Amount Paid</span>
                                <span className="text-right">₹ {numberFormat(data.amountPaid)}</span>
                            </div>
                            <div className="grid grid-cols-2 font-semibold items-center">
                                <span>Balance</span>
                                <span className="text-right">₹ {numberFormat(data.balance)}</span>
                            </div>
                        </div>
                    </div>
                    <div className={classes.modalFooter}>
                        <button onClick={onClose} className={classes.secondaryButton}>
                            Cancel
                        </button>
                        {!readonly && (
                            <>
                                {invoiceData === undefined && (
                                    <button onClick={() => onSaveClick("Draft")} className={classes.primaryButton}>
                                        Save as Draft
                                    </button>
                                )}
                                <button onClick={() => onSaveClick("")} className={classes.primaryButton}>
                                    Save
                                </button>
                                {invoiceData !== undefined && (
                                    <button
                                        onClick={() =>
                                            setConfirmationModalData({
                                                isOpen: true,
                                                header: "Cancel Invoice",
                                                message: `<p className="text-lg">Are you sure you want to cancel this invoice?</p>
                                                <div className="mt-3 space-y-1 text-base">
                                                    <p><b>Date:</b> ${new Date(data.date).toLocaleDateString("en-GB")}</p>
                                                    <p><b>Client:</b> ${clients.find((x) => x.id === data.clientId)?.name}</p>
                                                    <p><b>Amount:</b> ₹${Number(data.total).toLocaleString("en-IN")}</p>
                                                </div>
                                                <p className="mt-3 text-red-500 text-lg">
                                                    This action cannot be undone.
                                                </p>`,
                                                buttons: [
                                                    {
                                                        label: "Keep Invoice",
                                                        variant: "secondary",
                                                        onClick: () => setConfirmationModalData(defaultConfirmationModalData),
                                                    },
                                                    {
                                                        label: "Cancel Invoice",
                                                        variant: "danger",
                                                        onClick: () => {
                                                            onSaveClick("Cancelled");
                                                            setConfirmationModalData(defaultConfirmationModalData);
                                                        },
                                                    },
                                                ],
                                            })
                                        }
                                        className={classes.dangerButton}
                                    >
                                        Cancel Invoice
                                    </button>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
            <ConfirmModal {...confirmationModalData} />
        </>
    );
};

export default InvoiceModal;
