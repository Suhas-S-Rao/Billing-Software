import { useCallback, useEffect, useState } from "react";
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
                        <table className="w-full text-sm">
                            <thead className="sticky top-0 bg-gray-50">
                                <tr className="w-full">
                                    <th className={`${classes.columnHeader}`}></th>
                                    <th className={`${classes.columnHeader} w-[30%]`}>Service <span className="text-red-900">*</span></th>
                                    <th className={`${classes.columnHeader} w-[30%]`}>Description</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>Price</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>Qty</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>Tax %</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>Amount</th>
                                    {!readonly &&
                                        <th className="px-3 py-2 text-center" />
                                    }
                                </tr>
                            </thead>
                            <tbody>
                                {data.items.map((item, i) => (
                                    <tr key={item.id} className="border-t hover:bg-gray-50">
                                        <td className="p-2">{i + 1}</td>
                                        <td className="p-2">
                                            <div className="grid grid-cols-3 gap-2">
                                                {!readonly &&
                                                    <div className="col-span-1">
                                                        <SearchableSelect
                                                            options={serviceOptions}
                                                            value={item.serviceName || ""}
                                                            placeholder="Select service"
                                                            searchable={true}
                                                            disabled={readonly}
                                                            onChange={(id) => {
                                                                const s = services.find(x => x.id === id);
                                                                if (!s) return;
                                                                updateItem(item.id, "serviceName", s.name);
                                                                updateItem(item.id, "price", s.price);
                                                                updateItem(item.id, "description", s.description);
                                                            }}
                                                        />
                                                    </div>
                                                }
                                                <div className={`${!readonly ? "col-span-2":"col-span-3"}`}>
                                                    <TextInput
                                                        value={item.serviceName}
                                                        placeholder="Or type custom"
                                                        disabled={readonly}
                                                        onChange={(value) => {
                                                            updateItem(item.id, "id", "");
                                                            updateItem(item.id, "serviceName", value);
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-2">
                                            <TextInput value={item.description ?? ""} disabled={readonly} required={true} onChange={(value) => updateItem(item.id, "description", value)} />
                                        </td>
                                        <td className="p-2">
                                            <NumberInput value={item.price} disabled={readonly} required={true} onChange={(value) => updateItem(item.id, "price", value)} min={0} />
                                        </td>
                                        <td className="p-2">
                                            <NumberInput min={0} value={item.quantity} onChange={(value) => updateItem(item.id, "quantity", value)} disabled={readonly} />
                                        </td>
                                        <td className="p-2">
                                            <NumberInput min={0} value={item.tax} onChange={(value) => updateItem(item.id, "tax", value)} disabled={readonly} />
                                        </td>
                                        <td className="p-2 text-right font-semibold text-gray-700 pr-8">
                                            ₹{numberFormat(item.amount)}
                                        </td>
                                        {!readonly && (
                                            <td className="text-center">
                                                <button onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-600 pr-4 cursor-pointer">
                                                    <i className="ri-delete-bin-fill text-xl"></i>
                                                </button>
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {!readonly && (
                        <div>
                            <button onClick={addItem} className={classes.primaryButton}><i className="ri-add-line"></i>Add Service</button>
                        </div>
                    )}
                </div>
                <div className="flex justify-end m-6">
                    <div className="flex flex-col w-80 gap-2 text-sm">
                        <div className="grid grid-cols-[3fr_1fr] items-center">
                            <span>Subtotal</span>
                            <span className="text-right">₹{numberFormat(data.subtotal)}</span>
                        </div>
                        <div className="grid grid-cols-[2fr_1fr_1fr] items-center">
                            <span>Discount</span>
                            <div className={`inline-flex rounded-lg overflow-hidden border border-gray-300 shadow-sm mr-6 ${readonly ? "pointer-events-none" : ""}`}>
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
                        <div className="grid grid-cols-[3fr_1fr] font-semibold items-center">
                            <span>Total</span>
                            <span className="text-right">₹{numberFormat(data.total)}</span>
                        </div>
                        <div className="grid grid-cols-[3fr_1fr] items-center">
                            <span>Amount Paid</span>
                            <NumberInput min={0} value={data.amountPaid} onChange={(value) => handleChange("amountPaid", value)} disabled={readonly} />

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