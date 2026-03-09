import { useEffect, useState } from "react";
import type { ServiceData, ServiceModalProps } from "../types";
import parse from "html-react-parser";

const defaultServiceData: ServiceData = {
    id: "",
    name: "",
    description: "",
    price: 0,
    status: "Active"
};

const ServiceModal = ({
    isOpen = false,
    onClose,
    serviceData,
    onSave,
    readonly = false
}: ServiceModalProps) => {

    const serviceFields = [
        { label: "Service Name", name: "name", type: "text", required: true },
        { label: "Description", name: "description", type: "textarea", required: false },
        { label: "Price", name: "price", type: "number", required: true },
        { label: "Status", name: "status", type: "toggle", required: false, values: ["Inactive", "Active"] }
    ];

    const [status, setStatus] = useState(true);

    const [data, setData] = useState<ServiceData>(
        serviceData ?? defaultServiceData
    );

    useEffect(() => {
        if (serviceData) {
            setData(serviceData);
            setStatus(serviceData.status === "Active");
        } else {
            setData(defaultServiceData);
            setStatus(true);
        }
    }, [serviceData]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {

        const { name, value } = e.target;

        setData({
            ...data,
            [name]: name === "price" ? Number(value) : value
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
            {isOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-2xl">
                        <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 h-16 bg-emerald-50 rounded-t-xl">
                            <h2 className="text-2xl font-bold text-gray-900">
                                {serviceData === undefined ? "Add New Service" : readonly ? "Service Details" : "Edit Service"}
                            </h2>
                        </div>
                        <form className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
                            <div className="space-y-4">
                                {serviceFields.map((field) => (
                                    <div key={field.name}>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            {field.label}
                                            {field.required && !readonly && (
                                                <span className="text-red-500"> *</span>
                                            )}
                                        </label>
                                        {!readonly && (
                                            <>
                                                {["text", "number"].includes(field.type) && (
                                                    <input
                                                        name={field.name}
                                                        value={data[field.name as keyof typeof data] || ""}
                                                        onChange={handleChange}
                                                        placeholder={`Enter ${field.label} here.`}
                                                        required={field.required}
                                                        type={field.type}
                                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1"
                                                    />
                                                )}
                                                {field.type === "textarea" && (
                                                    <textarea
                                                        name={field.name}
                                                        value={data[field.name as keyof typeof data] || ""}
                                                        onChange={handleChange}
                                                        rows={3}
                                                        placeholder={`Enter ${field.label} here.`}
                                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1"
                                                    />
                                                )}
                                                {field.type === "toggle" && (
                                                    <div className="flex items-center gap-2">
                                                        <span className={`${!status ? "font-semibold" : ""} text-sm text-gray-700`}>
                                                            {field.values?.[0]}
                                                        </span>

                                                        <button
                                                            type="button"
                                                            onClick={toggleStatus}
                                                            className={`relative inline-flex h-6 w-11 items-center rounded-full cursor-pointer transition-colors ${status ? "bg-emerald-500" : "bg-gray-300"}`}>
                                                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${status ? "translate-x-6" : "translate-x-1"}`} />
                                                        </button>
                                                        <span className={`${status ? "font-semibold" : ""} text-sm text-gray-700`}>
                                                            {field.values?.[1]}
                                                        </span>
                                                    </div>
                                                )}
                                            </>
                                        )}
                                        {readonly && (
                                            <p className="whitespace-pre-line">{parse(String(data[field.name as keyof typeof data] || "-"))}</p>
                                        )}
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
                            {!readonly && (
                                <button
                                    onClick={(event) => onSaveClick(event)}
                                    className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium cursor-pointer"
                                >
                                    Save Service
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ServiceModal;