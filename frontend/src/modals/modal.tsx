import { useEffect, useState } from "react";
import NumberInput from "../components/inputs/numberInput";
import TextAreaInput from "../components/inputs/textAreaInput";
import TextInput from "../components/inputs/textInput";
import ToggleButton from "../components/toggleButton";
import { classes } from "../constants";
import type { ModalProps } from "../types";

const Modal = <T extends Record<string, any>>({ isOpen = false, onClose, data, fields, onSave, readonly = false, title }: ModalProps<T>) => {

    const [modalData, setModalData] = useState<T>(data);

    useEffect(() => {
        if (data) {
            setModalData(data);
        }
    }, [data]);

    const onInputChange = (name: keyof T, type: string, value: string | number) => {
        let newValue: string | number = value;
        if (type === "number") {
            newValue = Number(value);
        }
        else if (type === "email" && typeof value === "string") {
            newValue = value.toLowerCase();
        }
        else if ((name === "pan" || name === "gstin") && typeof value === "string") {
            newValue = value.toUpperCase();
        }
        setModalData(prev => ({
            ...prev,
            [name]: newValue
        }));
    };

    const toggleStatus = (name: keyof T) => {
        setModalData(prev => {
            const current = prev[name as keyof T] as string;
            return {
                ...prev,
                [name]: current === "Active" ? "Inactive" : "Active"
            };
        });
    };

    const onSaveClick = () => {
        onSave(modalData);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3 md:p-4 xl:p-6">
            {/* Modal Container */}
            <div className="bg-white rounded-lg w-full max-w-[95vw] md:max-w-2xl xl:max-w-3xl shadow-xl flex flex-col max-h-[92vh] md:max-h-[90vh]">
                {/* Header */}
                <div className={classes.modalHeader}>
                    <h2 className="font-bold text-gray-900 text-lg md:text-xl xl:text-2xl">
                        {title}
                    </h2>
                </div>
                {/* Form */}
                <form
                    id="modal-form"
                    className="p-3 md:p-5 xl:p-6 space-y-3 md:space-y-4 overflow-y-auto flex-1"
                    onSubmit={(e) => {
                        e.preventDefault();
                        onSaveClick();
                    }}
                >
                    <div className="space-y-3 md:space-y-4">
                        {fields.map(field => (
                            <div key={field.name}>
                                {readonly ? (
                                    <>
                                        <label className={classes.label}>
                                            {field.label}
                                        </label>
                                        <p className="whitespace-pre-line 
                                                      text-xs md:text-sm xl:text-base">
                                            {String(modalData[field.name as keyof typeof modalData] || "-")}
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        {(field.type === "text" || field.type === "tel" || field.type === "email") &&
                                            <TextInput
                                                label={field.label}
                                                required={field.required}
                                                disabled={readonly}
                                                value={modalData[field.name as keyof typeof modalData]?.toString() || ""}
                                                placeholder={`Enter ${field.label} here.`}
                                                onChange={(value) => onInputChange(field.name, field.type, value)}
                                                type={field.type}
                                            />
                                        }

                                        {field.type === "number" &&
                                            <NumberInput
                                                label={field.label}
                                                required={field.required}
                                                disabled={readonly}
                                                value={modalData[field.name as keyof typeof modalData]?.toString() || ""}
                                                placeholder={`Enter ${field.label} here.`}
                                                onChange={(value) => onInputChange(field.name, field.type, value)}
                                            />
                                        }
                                        {field.type === "textarea" &&
                                            <TextAreaInput
                                                label={field.label}
                                                required={field.required}
                                                disabled={readonly}
                                                value={modalData[field.name as keyof typeof modalData]?.toString() || ""}
                                                placeholder={`Enter ${field.label} here.`}
                                                onChange={(value) => onInputChange(field.name, field.type, value)}
                                            />
                                        }
                                        {field.type === "toggle" && (
                                            <ToggleButton
                                                label={field.label}
                                                required={field.required}
                                                status={modalData[field.name as keyof typeof modalData] === "Active"}
                                                onToggle={() => toggleStatus(field.name)}
                                                labels={field.values || ["Inactive", "Active"]}
                                            />
                                        )}
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </form>
                {/* Footer */}
                <div className={`${classes.modalFooter} flex flex-col md:flex-row gap-2 md:gap-3`}>
                    <button type="button" onClick={onClose} className={`${classes.secondaryButton} w-full md:w-auto`}>
                        Cancel
                    </button>

                    {!readonly && (
                        <button type="submit" form="modal-form" className={`${classes.primaryButton} w-full md:w-auto`}>
                            Save Service
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Modal;