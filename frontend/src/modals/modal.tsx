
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

    if (!isOpen) {
        return null
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-2xl shadow-xl flex flex-col max-h-[90vh]">
                <div className={classes.modalHeader}>
                    <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
                </div>
                <form
                    id="modal-form"
                    className="p-6 space-y-4 max-h-[75vh] overflow-y-auto"
                    onSubmit={(e) => {
                        e.preventDefault();
                        onSaveClick();
                    }}
                >
                    <div className="space-y-4">
                        {fields.map(field => (
                            <div key={field.name}>
                                {readonly ?
                                    (
                                        <>
                                            <label className={classes.label}>{field.label}</label>
                                            <p className="whitespace-pre-line">{String(modalData[field.name as keyof typeof modalData] || "-")}</p>
                                        </>
                                    ) : (
                                        <>
                                            {(field.type === "text" || field.type === "tel" || field.type === "email") &&
                                                <TextInput label={field.label} required={field.required} disabled={readonly} value={modalData[field.name as keyof typeof modalData]?.toString() || ""}
                                                    placeholder={`Enter ${field.label} here.`} onChange={(value) => onInputChange(field.name, field.type, value)} type={field.type} />
                                            }
                                            {field.type === "number" &&
                                                <NumberInput label={field.label} required={field.required} disabled={readonly} value={modalData[field.name as keyof typeof modalData]?.toString() || ""}
                                                    placeholder={`Enter ${field.label} here.`} onChange={(value) => onInputChange(field.name, field.type, value)} />
                                            }
                                            {field.type === "textarea" &&
                                                <TextAreaInput label={field.label} required={field.required} disabled={readonly} value={modalData[field.name as keyof typeof modalData]?.toString() || ""}
                                                    placeholder={`Enter ${field.label} here.`} onChange={(value) => onInputChange(field.name, field.type, value)} />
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
                                    )
                                }
                            </div>
                        ))}
                    </div>

                </form>
                <div className={classes.modalFooter}>
                    <button type="button" onClick={onClose} className={classes.secondaryButton}>
                        Cancel
                    </button>

                    {!readonly && (
                        <button type="submit" form="modal-form" className={classes.primaryButton}>
                            Save Service
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Modal;