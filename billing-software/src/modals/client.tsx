import { useEffect, useState } from "react";
import type { ClientData, ClientModalProps } from "../types";
import parse from "html-react-parser";

const defaultClientData: ClientData = {
    id: "",
    name: "",
    phone: "",
    email: "",
    pan: "",
    gstin: "",
    address: "",
    notes: "",
    status: "Active"
}
const ClientModal = ({ isOpen = false, onClose, clientData, onSave, readonly = false }: ClientModalProps) => {
    const clientFields = [
        { label: "Client Name", name: "name", type: "text", required: true },
        { label: "Phone", name: "phone", type: "tel", required: true },
        { label: "Email", name: "email", type: "email", required: false },
        { label: "PAN", name: "pan", type: "text", required: false },
        { label: "GSTIN", name: "gstin", type: "text", required: false },
        { label: "Address", name: "address", type: "textarea", required: false },
        { label: "Notes", name: "notes", type: "textarea", required: false },
        { label: "Status", name: "status", type: "toggle", required: false, values: ["Inactive", "Active"] }
    ];

    const [status, setStatus] = useState(true);

    const [data, setData] = useState<ClientData>(clientData ?? defaultClientData);

    useEffect(() => {
        if (clientData) {
            setData(clientData);
            setStatus(clientData.status === "Active");
        } else {
            setData(defaultClientData);
            setStatus(true);
        }
    }, [clientData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        let formattedValue = value;
        if (name === "email") {
            formattedValue = value.toLowerCase();
        }
        else if (name === "pan" || name === "gstin") {
            formattedValue = value.toUpperCase();
        }
        setData({
            ...data,
            [name]: formattedValue
        });
    };

    const toggleStatus = () => {
        const newStatus = !status;
        setStatus(newStatus);
        setData({
            ...data,
            status: newStatus ? "Active" : "Inactive"
        });
    };

    const onSaveClick = (e: React.MouseEvent) => {
        e.preventDefault();
        onSave(data);
        onClose();
    };

    return (
        <>
            {isOpen &&
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-2xl">
                        <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 h-16 bg-emerald-50 rounded-t-xl">
                            <h2 className="text-2xl font-bold text-gray-900">{clientData === undefined ? "Add New Client" : (readonly ? "Client Details" : "Edit Client")} </h2>
                        </div>
                        <form className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
                            <div className="space-y-4">
                                {clientFields.map((field) => (
                                    <div key={field.name}>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            {field.label}
                                            {field.required && !readonly && <span className="text-red-500"> *</span>}
                                        </label>
                                        {!readonly &&
                                            <>
                                                {["text", "tel", "email"].includes(field.type) && (
                                                    <input
                                                        name={field.name}
                                                        value={data[field.name as keyof typeof data] || ""}
                                                        onChange={handleChange}
                                                        placeholder={`Enter ${field.label} here.`}
                                                        required={field.required}
                                                        type={field.type}
                                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-offset-0"
                                                    />
                                                )}
                                                {field.type === "textarea" && (
                                                    <textarea
                                                        name={field.name}
                                                        value={data[field.name as keyof typeof data] || ""}
                                                        onChange={handleChange}
                                                        rows={3}
                                                        placeholder={`Enter ${field.label} here.`}
                                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-offset-0"
                                                    />
                                                )}
                                                {field.type === "toggle" &&
                                                    <div className="flex items-center gap-2">
                                                        {field.values &&
                                                            <span className={`${!status ? "font-semibold" : ""} text-sm text-gray-700`}>
                                                                {field.values?.[0]}
                                                            </span>
                                                        }
                                                        <button type="button" onClick={toggleStatus}
                                                            className={`relative inline-flex h-6 w-11 items-center rounded-full cursor-pointer transition-colors ${status ? "bg-emerald-500" : "bg-gray-300"}`}
                                                        >
                                                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${status ? "translate-x-6" : "translate-x-1"}`} />
                                                        </button>
                                                        {field.values &&
                                                            <span className={`${status ? "font-semibold" : ""} text-sm text-gray-700`}>
                                                                {field.values?.[1]}
                                                            </span>
                                                        }
                                                    </div>
                                                }
                                            </>
                                        }
                                        {readonly &&
                                            <p className="whitespace-pre-line">{parse(data[field.name as keyof typeof data] || "-")}</p>
                                        }
                                    </div>
                                ))}
                            </div>
                        </form>
                        <div className="flex justify-end gap-3 p-4 border-t border-gray-200 bg-emerald-50 rounded-b-xl">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            {!readonly && <button
                                onClick={(event) => onSaveClick(event)}
                                className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium cursor-pointer"
                            >
                                Save Client
                            </button>
                            }
                        </div>
                    </div>
                </div>
            }
        </>
    );
};

export default ClientModal;