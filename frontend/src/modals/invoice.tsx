import { useCallback, useEffect, useRef, useState } from "react";
import DateInput from "../components/inputs/dateInput";
import NumberInput from "../components/inputs/numberInput";
import SearchableSelect from "../components/inputs/searchableSelect";
import TextInput from "../components/inputs/textInput";
import { classes } from "../constants";
import { useData } from "../context/dataContext";
import { defaultInvoiceData, defaultInvoiceItem } from "../defaultValues";
import type { InvoiceData, InvoiceItem, InvoiceModalProps, InvoiceStatus } from "../types";
import { numberFormat } from "../helper";

const InvoiceModal = ({ isOpen, onClose, onSave, invoiceData, readonly = false }: InvoiceModalProps) => {
    const [data, setData] = useState<InvoiceData>(defaultInvoiceData);
    const { clients, services } = useData();
    const invoiceStatus: { id: string, status: InvoiceStatus }[] = [
        { id: "1", status: "Draft", },
        { id: "2", status: "Sent", },
        { id: "3", status: "Paid", },
        { id: "4", status: "Partial", },
        { id: "5", status: "Overdue", },
        { id: "6", status: "Cancelled" }
    ];
    const paymentOptions: { id: string, value: string }[] = [
        { id: "Cash", value: "Cash" },
        { id: "UPI", value: "UPI" },
        { id: "BankTransfer", value: "Bank Transfer" },
        { id: "Card", value: "Card" },
        { id: "Cheque", value: "Cheque" }
    ]
    const serviceOptions = services.map(s => ({
        id: s.id || "",
        value: s.name
    }));
    const invoiceStatusOptions = invoiceStatus.map(x => ({
        id: x.id,
        value: x.status
    }));

    const invoiceStatusById = new Map(invoiceStatus.map(x => [x.id, x.status]));
    const invoiceStatusIdByStatus = new Map(invoiceStatus.map(x => [x.status, x.id]));

    const clientOptions = clients.map(x => ({
        id: x.id || "",
        value: x.name
    }));

    const calculateTotals = (items: InvoiceItem[], discount: number, discountType: "%" | "₹", amountPaid: number) => {
        const subtotal = items.reduce((sum, item) => sum + item.amount, 0);

        const discountAmount =
            discountType === "₹"
                ? Math.min(discount || 0, subtotal)
                : Math.min((discount || 0) * subtotal / 100, subtotal);

        const total = Math.max(0, subtotal - discountAmount);
        const balance = Math.max(0, total - amountPaid);

        return { subtotal, total, balance };
    };
    useEffect(() => {
        if (!isOpen) return;

        if (invoiceData) {
            setData({
                ...invoiceData,
                items: [...invoiceData.items]
            });
        } else {
            setData({
                ...defaultInvoiceData,
                items: [{ ...defaultInvoiceItem, id: crypto.randomUUID() }]
            });
        }
    }, [isOpen]);

    const addItem = useCallback(() => {
        setData(prev => ({
            ...prev,
            items: [
                ...prev.items,
                { ...defaultInvoiceItem, id: crypto.randomUUID() }
            ]
        }));
    }, []);

    const removeItem = (id: string) => {
        setData(prev => {
            if (prev.items.length === 1) {
                return prev;
            }
            return {
                ...prev, items: prev.items.filter(item => item.id !== id)
            };
        });

    };
    
    const updateItem = useCallback((id: string, field: keyof InvoiceItem, value: string | number) => {
        setData(prev => {

            const updatedItems = prev.items.map(item => {
                if (item.id !== id) return item;
                if (field === "serviceName" || field === "description") {
                    return { ...item, [field]: value };
                }
                const numericValue = typeof value === "string" && value.endsWith(".0") ? Number(value) : Math.max(0, Math.round(Number(value || 0) * 100) / 100);
                const updatedItem = { ...item, [field]: numericValue };
                const amount = updatedItem.price * updatedItem.quantity * (1 + updatedItem.tax / 100);
                updatedItem.amount = Math.round(amount * 100) / 100;
                return updatedItem;
            });

            const { subtotal, total, balance } = calculateTotals(updatedItems, prev.discount, prev.discountType, prev.amountPaid);
            return {
                ...prev, items: updatedItems, subtotal, total, balance
            };

        });
    }, []);

    const handleChange = (name: string, value: string | number | Date) => {
        setData(prev => {

            let parsedValue: string | number | Date = value;

            if (name === "invoiceDate" || name === "dueDate") {
                parsedValue = value instanceof Date ? value : new Date(value);
            }
            else {
                const num = typeof value === "string" || typeof value === "number" ? Math.max(0, parseFloat(Number(value || 0).toFixed(2))) : 0;
                if (name === "discount") {
                    parsedValue = prev.discountType === "%" ? Math.min(num, 100) : num;
                }
                else if (name === "amountPaid") {
                    parsedValue = num;
                }
            }
            const updated = { ...prev, [name]: parsedValue };
            const { subtotal, total, balance } = calculateTotals(prev.items, Number(updated.discount), updated.discountType as "%" | "₹", Number(updated.amountPaid));
            return { ...updated, subtotal, total, balance };
        });
    };

    const changeDiscountType = (type: "%" | "₹") => {
        setData(prev => {
            const { subtotal, total, balance } = calculateTotals(prev.items, prev.discount, type, prev.amountPaid);
            return {
                ...prev, subtotal, total, balance, discountType: type
            };
        });
    };

    const onSaveClick = () => {
        if (!data.clientId) {
            alert("Client can not be empty");
            return;
        }
        if (data.items.find(x => x.serviceName.trim() === "")) {
            alert("Service Name can not be empty");
            return;
        }
        onSave(data);
        onClose();
    };
    const updatePayment = (id: string, name: string, value: string | Number | Date) => {
        setData(prev => ({
            ...prev,
            payments: (prev.payments ?? []).map(x =>
                x.id === id ? { ...x, [name]: value } : x
            )
        }));
    }

    const paymentsRef = useRef<HTMLDivElement | null>(null);

    const addPayment = () => {
        setData(prev => ({
            ...prev,
            payments: [
                ...(prev.payments ?? []),
                {
                    id: crypto.randomUUID(), mode: "Cash", amount: 0, notes: "", date: new Date()
                }
            ]
        }));
    };

    useEffect(() => {
        const container = paymentsRef.current;
        if (container) {
            container.scrollTo({
                left: container.scrollWidth, // 👈 go to extreme right
                behavior: "smooth"
            });
        }
    }, [data.payments]);

    const removePayment = (id: string) => {
        setData(prev => {
            const updatedPayments = (prev.payments ?? []).filter(x => x.id !== id);
            const amountPaid = updatedPayments.reduce((s, x) => s + x.amount, 0);
            const { subtotal, total, balance } = calculateTotals(prev.items, prev.discount, prev.discountType, amountPaid);

            return {
                ...prev, payments: updatedPayments, amountPaid, subtotal, total, balance
            };
        });
    }
    if (!isOpen) {
        return null;
    }

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-6">
            <div className="bg-white rounded-xl w-full max-w-[90vw] shadow-lg flex flex-col h-[90vh]">
                <div className={classes.modalHeader}>
                    <h2 className="text-2xl font-bold text-gray-900">{invoiceData === undefined ? "Create Invoice" : readonly ? "Invoice Details" : "Edit Invoice"}</h2>
                </div>
                <div className="m-6 flex-1 flex flex-col min-h-0 gap-4">
                    <div className="grid grid-cols-4 gap-4">
                        <SearchableSelect
                            label="Client" required={true} options={clientOptions} value={data.clientId} placeholder="Select client..." searchable={true} disabled={readonly}
                            onChange={(id) => setData(prev => ({ ...prev, clientId: id }))}
                        />
                        <DateInput label="Invoice Date" required={true} value={data.invoiceDate} onChange={(val) => handleChange("invoiceDate", val)} disabled={readonly} />
                        <DateInput label="Due Date" required={true} value={data.dueDate} onChange={(val) => handleChange("dueDate", val)} disabled={readonly} />
                        <SearchableSelect
                            label="Status" options={invoiceStatusOptions} value={invoiceStatusIdByStatus.get(data.status) ?? ""} disabled={readonly}
                            onChange={(id) => {
                                const status = invoiceStatusById.get(id);
                                if (status) {
                                    setData(prev => ({ ...prev, status }));
                                }
                            }}
                        />
                    </div>
                    <div className="border rounded-lg overflow-y-auto flex-1 min-h-0">
                        <table className="w-full text-sm border rounded-lg overflow-hidden">
                            <thead className="sticky top-0 bg-gray-100 z-10">
                                <tr>
                                    <th className={classes.columnHeader}>#</th>
                                    <th className={`${classes.columnHeader} w-[20%]`}>
                                        Service <span className="text-red-500">*</span>
                                    </th>
                                    <th className={`${classes.columnHeader} w-[20%]`}>Description</th>
                                    <th className={`${classes.columnHeader} w-[8%]`}>Qty</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>Price</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>Discount</th>
                                    <th className={`${classes.columnHeader} w-[12%]`}>Taxable</th>

                                    {/* ✅ Tax Header */}
                                    <th className={`${classes.columnHeader} w-[14%]`}>
                                        <div className="text-center">
                                            <div className="mb-1">Tax %</div>
                                            <div className="grid grid-cols-3 text-xs">
                                                <span>SGST</span>
                                                <span>CGST</span>
                                                <span>IGST</span>
                                            </div>
                                        </div>
                                    </th>

                                    <th className={`${classes.columnHeader} w-[10%]`}>Tax Amt</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>Subtotal</th>

                                    {!readonly && <th className="px-2 py-2"></th>}
                                </tr>
                            </thead>

                            <tbody>
                                {data.items.map((item, i) => (
                                    <tr key={item.id} className="border-t hover:bg-gray-50">

                                        {/* Index */}
                                        <td className="p-2 text-center">{i + 1}</td>

                                        {/* Service */}
                                        <td className="p-2">
                                            <div className="grid grid-cols-3 gap-2">
                                                {!readonly && (
                                                    <SearchableSelect
                                                        options={serviceOptions}
                                                        value={item.serviceName || ""}
                                                        onChange={(id) => {
                                                            const s = services.find(x => x.id === id);
                                                            if (!s) return;
                                                            updateItem(item.id, "serviceName", s.name);
                                                            updateItem(item.id, "price", s.price);
                                                            updateItem(item.id, "description", s.description);
                                                        }}
                                                    />
                                                )}

                                                <TextInput
                                                    value={item.serviceName}
                                                    onChange={(value) => {
                                                        updateItem(item.id, "id", "");
                                                        updateItem(item.id, "serviceName", value);
                                                    }}
                                                />
                                            </div>
                                        </td>

                                        {/* Description */}
                                        <td className="p-2">
                                            <TextInput
                                                value={item.description ?? ""}
                                                onChange={(value) => updateItem(item.id, "description", value)}
                                            />
                                        </td>

                                        {/* Qty */}
                                        <td className="p-2">
                                            <NumberInput
                                                value={item.quantity}
                                                onChange={(value) => updateItem(item.id, "quantity", value)}
                                            />
                                        </td>

                                        {/* Price */}
                                        <td className="p-2">
                                            <NumberInput
                                                value={item.price}
                                                onChange={(value) => updateItem(item.id, "price", value)}
                                            />
                                        </td>

                                        {/* Discount */}
                                        <td className="p-2">
                                            <NumberInput
                                                value={item.discount || 0}
                                                onChange={(value) => updateItem(item.id, "discount", value)}
                                            />
                                        </td>

                                        {/* Taxable */}
                                        <td className="p-2">
                                            ₹{numberFormat(calculateTaxAmt(item))}

                                        </td>

                                        {/* ✅ Tax Split (FIXED GRID) */}
                                        <td className="p-2">
                                            <div className="grid grid-cols-3 gap-1">
                                                <NumberInput
                                                    value={item.sgst || 0}
                                                    onChange={(v) => updateItem(item.id, "sgst", v)}
                                                />
                                                <NumberInput
                                                    value={item.cgst || 0}
                                                    onChange={(v) => updateItem(item.id, "cgst", v)}
                                                />
                                                <NumberInput
                                                    value={item.igst || 0}
                                                    onChange={(v) => updateItem(item.id, "igst", v)}
                                                />
                                            </div>
                                        </td>

                                        {/* Tax Amount */}
                                        <td className="p-2 text-center">
                                            ₹{numberFormat(item.taxAmount || 0)}
                                        </td>

                                        {/* Subtotal */}
                                        <td className="p-2 text-right font-semibold pr-4">
                                            ₹{numberFormat(item.amount)}
                                        </td>

                                        {/* Delete */}
                                        {!readonly && (
                                            <td className="text-center">
                                                <button
                                                    onClick={() => removeItem(item.id)}
                                                    className="text-red-500 hover:text-red-600"
                                                >
                                                    <i className="ri-delete-bin-fill text-lg"></i>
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
                            <button onClick={addItem} className={classes.primaryButton}><i className="ri-add-line"></i>Add Service</button>
                            <button onClick={addPayment} className={classes.primaryButton}><i className="ri-add-line"></i> Add Payment</button>
                        </div>
                    )}
                </div>
                <div className="flex justify-between gap-5 m-6">

                    <div
                        ref={paymentsRef}
                        className="flex flex-1 gap-4 p-4 overflow-x-auto scroll-smooth bg-gray-50 rounded-xl border"
                    >
                        {data.payments && (
                            <>
                                <div className="sticky top-0 left-0 flex flex-col text-xs font-semibold text-gray-500 min-w-max bg-white border rounded-xl p-3 space-y-2 z-[100] shadow-xl shadow-black/75">
                                    <p className="h-10 flex items-center">Payment Mode</p>
                                    <p className="h-10 flex items-center">Amount</p>
                                    <p className="h-10 flex items-center">Date</p>
                                    <p className="h-10 flex items-center">Notes</p>
                                    <p className="h-10 flex items-center text-red-500">Action</p>
                                </div>
                                {data.payments?.map((p) => (
                                    <div key={p.id} className="min-w-max bg-white border rounded-xl p-3 space-y-2 shadow-sm hover:shadow-md transition" >
                                        <SearchableSelect options={paymentOptions} value={p.mode} onChange={(value) => updatePayment(p.id, "mode", value)} disabled={readonly} />
                                        <NumberInput value={p.amount} min={0} onChange={(value) => updatePayment(p.id, "amount", value)} disabled={readonly} />
                                        <DateInput value={p.date} onChange={(value) => updatePayment(p.id, "date", value)} disabled={readonly} />
                                        <TextInput value={p.notes || ""} placeholder="Notes" onChange={(value) => updatePayment(p.id, "notes", value)} disabled={readonly} />
                                        {!readonly && (
                                            <button className="flex items-center justify-center w-full h-10 text-white bg-red-500 hover:bg-red-600 rounded-lg transition cursor-pointer" onClick={() => removePayment(p.id)}>
                                                <i className="ri-delete-bin-fill text-lg mr-2"></i>Remove
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </>
                        )}
                    </div>
                    <div className="flex flex-col justify-end w-80 gap-5 text-mb p-6 bg-gray-50 rounded-xl border">
                        <div className="grid grid-cols-[5fr_4fr] items-center">
                            <span>Subtotal</span>
                            <span className="text-right">₹{numberFormat(data.subtotal)}</span>
                        </div>
                        <div className="grid grid-cols-[5fr_2fr_2fr] items-center">
                            <span>Discount</span>
                            <div className={`inline-flex rounded-lg overflow-hidden border border-gray-300 shadow-sm mr-2 ${readonly ? "pointer-events-none" : ""}`}>
                                <button
                                    type="button"
                                    className={`w-10 h-8 flex items-center justify-center font-semibold cursor-pointer transition active:scale-95 ${data.discountType === "%" ? "bg-emerald-500 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-700"} border-r border-gray-300 `}
                                    onClick={() => changeDiscountType("%")}>
                                    %
                                </button>
                                <button
                                    type="button"
                                    className={`w-10 h-8 flex items-center justify-center font-semibold cursor-pointer transition active:scale-95 ${data.discountType === "₹" ? "bg-emerald-500 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-700"}`}
                                    onClick={() => changeDiscountType("₹")}>
                                    ₹
                                </button>
                            </div>
                            <NumberInput min={0} max={data.discountType === "%" ? 100 : undefined} value={data.discount} onChange={(value) => handleChange("discount", value)} disabled={readonly} />
                        </div>

                        <div className="grid grid-cols-[5fr_4fr] font-semibold items-center">
                            <span>Total</span>
                            <span className="text-right">₹{numberFormat(data.total)}</span>
                        </div>
                        <div className="grid grid-cols-[3fr_1fr] items-center">
                            <span>Amount Paid</span>
                            <span className="text-right">₹{numberFormat(data.balance)}</span>
                        </div>
                        <div className="grid grid-cols-[3fr_1fr] font-semibold items-center">
                            <span>Balance</span>
                            <span className="text-right">₹{numberFormat(data.balance)}</span>
                        </div>
                    </div>
                </div>
                <div className={classes.modalFooter}>
                    <button onClick={onClose} className={classes.secondaryButton}>Cancel</button>
                    {!readonly && (
                        <button onClick={onSaveClick} className={classes.primaryButton}>Save Invoice</button>
                    )}
                </div>
            </div>
        </div>
    );
};
export default InvoiceModal;