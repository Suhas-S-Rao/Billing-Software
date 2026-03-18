import { useCallback, useEffect, useRef, useState } from "react";
import DateInput from "../components/inputs/dateInput";
import NumberInput from "../components/inputs/numberInput";
import SearchableSelect from "../components/inputs/searchableSelect";
import TextInput from "../components/inputs/textInput";
import { classes, invoiceStatusOptions, paymentOptions } from "../constants";
import { useData } from "../context/dataContext";
import { defaultInvoiceData, defaultInvoiceItem, defaultPayment } from "../defaultValues";
import { numberFormat } from "../helper";
import type { InvoiceData, InvoiceItem, InvoiceModalProps, Payment } from "../types";

const InvoiceModal = ({ isOpen, onClose, onSave, invoiceData, readonly = false }: InvoiceModalProps) => {
    const [data, setData] = useState<InvoiceData>(defaultInvoiceData);
    const { clients, services } = useData();
    const paymentsRef = useRef<HTMLDivElement | null>(null);
    const itemsRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const container = paymentsRef.current;
        if (container) {
            container.scrollTo({
                left: container.scrollWidth,
                behavior: "smooth"
            });
        }
    }, [data.payments]);

    useEffect(() => {
        const container = itemsRef.current;
        if (container) {
            container.scrollTo({
                top: container.scrollHeight,
                behavior: "smooth"
            });
        }
    }, [data.items]);

    const serviceOptions = services.map(s => ({
        id: s.id || "",
        value: s.name
    }));

    const clientOptions = clients.map(x => ({
        id: x.id || "",
        value: x.name
    }));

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
            const round = (n: number) => Math.round(n * 100) / 100;

            const items = prev.items.filter(item => item.id !== id);
            const totals = items.reduce((acc, item) => {
                acc.taxableAmt += item.taxableAmt;
                acc.total += item.total;
                acc.sgst += round(item.taxableAmt * (item.sgst / 100));
                acc.cgst += round(item.taxableAmt * (item.cgst / 100));
                acc.igst += round(item.taxableAmt * (item.igst / 100));
                return acc;
            }, { taxableAmt: 0, total: 0, sgst: 0, cgst: 0, igst: 0 });

            return { ...prev, ...totals, items };
        });
    };

    const updateItem = useCallback((id: string, field: keyof InvoiceItem, value: string | number) => {
        setData(prev => {
            const totalAmt = { taxableAmt: 0, total: 0, sgst: 0, cgst: 0, igst: 0, balance: 0 };
            const round = (n: number) => Math.round(n * 100) / 100;

            const updatedItems = prev.items.map(item => {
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

                const formatedValue = field !== "discountType"
                    ? typeof value === "string" && value.endsWith(".0")
                        ? Number(value)
                        : Math.max(0, round(Number(value) || 0))
                    : value;

                const updatedItem = { ...item, [field]: formatedValue };

                const amount = (updatedItem.quantity * updatedItem.price);

                const discountAmt = updatedItem.discountType === "%"
                    ? round(amount * updatedItem.discount / 100)
                    : updatedItem.discount;

                const taxableAmt = round(Math.max(0, amount - discountAmt));

                const sgst = round(taxableAmt * (updatedItem.sgst) / 100);
                const cgst = round(taxableAmt * (updatedItem.cgst) / 100);
                const igst = round(taxableAmt * (updatedItem.igst) / 100);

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
                ...prev, ...totalAmt, items: updatedItems
            };
        });
    }, []);

    const updateInvoice = (name: string, value: string | Date) => {
        setData(prev => {
            let parsedValue: string | Date = value;

            if (name === "invoiceDate" || name === "dueDate") {
                parsedValue = value instanceof Date ? value : new Date(value);
            }

            return { ...prev, [name]: parsedValue };
        });
    };

    const updatePayment = (id: string, field: keyof Payment, value: string | number | Date) => {
        setData(prev => {
            const updatedPayments = prev.payments.map(pay =>
                pay.id === id ? { ...pay, [field]: value } : pay
            );

            const round = (n: number) => Math.round(n * 100) / 100;

            const amountPaid = round(updatedPayments.reduce((sum, pay) => {
                return sum + (Number(pay.amount) || 0);
            }, 0));

            const balance = round(prev.total - amountPaid);

            return {
                ...prev, payments: updatedPayments, amountPaid, balance
            };
        });
    };

    const addPayment = () => {
        setData(prev => ({
            ...prev,
            payments: [...prev.payments, { ...defaultPayment, id: crypto.randomUUID() }]
        }));
    };

    const removePayment = (id: string) => {
        setData(prev => {
            const payments = prev.payments.filter(pay => pay.id !== id);
            const round = (n: number) => Math.round(n * 100) / 100;

            const amountPaid = round(payments.reduce((sum, pay) => sum + (Number(pay.amount) || 0), 0));
            const balance = round(prev.total - amountPaid);

            return {
                ...prev, payments, amountPaid, balance
            };
        });
    };

    if (!isOpen) {
        return null;
    }

    const onSaveClick = (as: string) => {
        if (!data.clientId) {
            alert("Client cannot be empty");
            return;
        }
        if (data.items.find(x => x.serviceName.trim() === "")) {
            alert("Service Name cannot be empty");
            return;
        }
        if (data.payments.find(x => x.amount === 0)) {
            alert("Payment cannot be empty");
            return;
        }

        let invoiceDataToSave = data;

        if (as === "Draft") {
            invoiceDataToSave.status = "Draft";
        }
        else if (data.balance === 0) {
            invoiceDataToSave.status = "Paid";
        }
        else if (data.balance !== 0 && data.dueDate > new Date()) {
            invoiceDataToSave.status = "Overdue";
        }
        else if (data.balance !== 0) {
            invoiceDataToSave.status = "Partial";
        }

        onSave(invoiceDataToSave);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 md:p-6">
            <div className="bg-white rounded-xl w-full max-w-[98vw] xl:max-w-[90vw] shadow-lg flex flex-col h-[95vh] md:h-[90vh]">
                <div className={classes.modalHeader}>
                    <h2 className="text-2xl font-bold text-gray-900">{invoiceData === undefined ? "Create Invoice" : readonly ? "Invoice Details" : "Edit Invoice"}</h2>
                </div>
                <div className="overflow-y-auto">
                    <div className="m-6 flex-1 flex flex-col min-h-0 gap-4">
                        <div className="grid grid-cols-4 gap-3 md:gap-4">
                            <SearchableSelect
                                label="Client" required={true} options={clientOptions} value={data.clientId} placeholder="Select client..." searchable={true} disabled={readonly}
                                onChange={(value) => updateInvoice("clientId", value)}
                            />
                            <DateInput label="Invoice Date" required={true} value={data.date} onChange={(val) => updateInvoice("invoiceDate", val)} disabled={readonly} />
                            <DateInput label="Due Date" required={true} value={data.dueDate} onChange={(val) => updateInvoice("dueDate", val)} disabled={readonly} />
                            <SearchableSelect
                                label="Status" options={invoiceStatusOptions} value={data.status} disabled={readonly}
                                onChange={(value) => updateInvoice("status", value)}
                            />
                        </div>
                        <div ref={itemsRef} className="flex flex-col justify-between border rounded-lg flex-1 min-h-[300px] overflow-auto">
                            <table className="w-full text-sm rounded-lg min-w-[1100px]">
                                <thead className="sticky top-0 bg-gray-100 z-10">
                                    <tr>
                                        <th className={classes.columnHeader}>#</th>
                                        <th className={`${classes.columnHeader} w-[25%]`}>
                                            Service <span className="text-red-500">*</span>
                                        </th>
                                        <th className={`${classes.columnHeader} w-[20%]`}>Description</th>
                                        <th className={`${classes.columnHeader} w-[5%]`}>Qty</th>
                                        <th className={`${classes.columnHeader} w-[8%]`}>Price</th>
                                        <th className={`${classes.columnHeader} w-[8%]`}>Discount</th>
                                        <th className={`${classes.columnHeader} w-[8%]`}>Taxable Amt</th>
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
                                                                value={item.serviceName || ""}
                                                                onChange={(id) => {
                                                                    const s = services.find(x => x.id === id);
                                                                    if (!s) return;
                                                                    updateItem(item.id, "serviceName", s.name);
                                                                    updateItem(item.id, "price", s.price);
                                                                    updateItem(item.id, "description", s.description);
                                                                    updateItem(item.id, "sgst", s.sgst);
                                                                    updateItem(item.id, "cgst", s.cgst);
                                                                    updateItem(item.id, "igst", s.igst);
                                                                }}
                                                                placeholder="Select the service"
                                                                disabled={readonly}
                                                                searchable={true}
                                                            />
                                                        </div>
                                                    )}
                                                    <div className={`${!readonly ? "col-span-2" : "col-span-3"}`}>
                                                        <TextInput value={item.serviceName}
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
                                                        <button
                                                            type="button"
                                                            className={`w-6 h-6 font-semibold cursor-pointer transition active:scale-95 ${item.discountType === "%" ? "bg-emerald-500 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-700"} `}
                                                            onClick={() => updateItem(item.id, "discountType", "%")}>
                                                            %
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className={`w-6 h-6 font-semibold cursor-pointer transition active:scale-95 ${item.discountType === "₹" ? "bg-emerald-500 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-700"}`}
                                                            onClick={() => updateItem(item.id, "discountType", "₹")}>
                                                            ₹
                                                        </button>
                                                    </div>
                                                    <div className="flex-1">
                                                        <NumberInput min={0} max={item.discountType === "%" ? 100 : undefined} value={item.discount} onChange={(value) => updateItem(item.id, "discount", value)} disabled={readonly} />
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
                                                    <button onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-600 cursor-pointer" >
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
                            <div className="flex flex-wrap gap-3">
                                <button onClick={addItem} className={classes.primaryButton}><i className="ri-add-line"></i>Add Service</button>
                                <button onClick={addPayment} className={classes.primaryButton}><i className="ri-add-line"></i> Add Payment</button>
                            </div>
                        )}
                    </div>
                    <div className="flex flex-row justify-between gap-5 m-6">
                        <div className="flex flex-1 gap-4 p-4 overflow-x-auto scroll-smooth bg-gray-50 rounded-xl border">
                            {data.payments.length > 0 && (
                                <>
                                    <div className="flex flex-col max-h-max text-xs font-semibold text-gray-500 min-w-max bg-white border rounded-xl p-3 space-y-2 z-[100] shadow">
                                        <p className="h-10 flex items-center">Payment Mode</p>
                                        <p className="h-10 flex items-center">Amount</p>
                                        <p className="h-10 flex items-center">Date</p>
                                        <p className="h-10 flex items-center">Notes</p>
                                        {!readonly && (
                                            <p className="h-10 flex items-center text-red-500">Action</p>
                                        )}
                                    </div>
                                    <div ref={paymentsRef} className="flex flex-1 gap-4 overflow-x-auto scroll-smooth">
                                        {data.payments.map((pay) => (
                                            <div key={pay.id} className="min-w-[220px] max-h-max bg-white border rounded-xl p-3 space-y-2 shadow hover:shadow-md transition" >
                                                <SearchableSelect options={paymentOptions} value={pay.mode} onChange={(value) => updatePayment(pay.id, "mode", value)} disabled={readonly} />
                                                <NumberInput value={pay.amount} min={0} onChange={(value) => updatePayment(pay.id, "amount", value)} disabled={readonly} />
                                                <DateInput value={pay.date} onChange={(value) => updatePayment(pay.id, "date", value)} disabled={readonly} />
                                                <TextInput value={pay.notes || ""} placeholder="Notes" onChange={(value) => updatePayment(pay.id, "notes", value)} disabled={readonly} />
                                                {!readonly && (
                                                    <button className="flex items-center justify-center w-full h-10 text-white bg-red-500 hover:bg-red-600 rounded-lg transition cursor-pointer" onClick={() => removePayment(pay.id)}>
                                                        <i className="ri-delete-bin-fill text-lg mr-2"></i>Remove
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                        <div className="flex flex-col justify-end w-100 gap-3 text-mb p-4 bg-gray-50 rounded-xl border">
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
                </div>
                <div className={classes.modalFooter}>
                    <button onClick={onClose} className={classes.secondaryButton}>Cancel</button>
                    {!readonly && (
                        <>
                            <button onClick={() => onSaveClick("Draft")} className={classes.primaryButton}>Save as Draft</button>
                            <button onClick={() => onSaveClick("")} className={classes.primaryButton}>Save</button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};
export default InvoiceModal;