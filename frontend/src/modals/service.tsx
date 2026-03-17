import { useEffect, useState } from "react";
import { defaultServiceData } from "../defaultValues";
import type { ModalFields, ServiceData, ServiceModalProps } from "../types";
import Modal from "./modal";

const ServiceModal = ({ isOpen = false, onClose, serviceData, onSave, readonly = false }: ServiceModalProps) => {
    const serviceFields: ModalFields<ServiceData>[] = [
        { label: "Service Name", name: "name", type: "text", required: true },
        { label: "Description", name: "description", type: "textarea", required: false },
        { label: "Price", name: "price", type: "number", required: true },
        { label: "SGST", name: "sgst", type: "number", required: false },
        { label: "CGST", name: "cgst", type: "number", required: false },
        { label: "IGST", name: "igst", type: "number", required: false },
        { label: "Status", name: "status", type: "toggle", required: false, values: ["Inactive", "Active"] }
    ];
    const [data, setData] = useState<ServiceData>(
        serviceData ?? defaultServiceData
    );

    useEffect(() => {
        if (serviceData) {
            setData(serviceData);
        } else {
            setData(defaultServiceData);
        }
    }, [serviceData]);

    return (
        <Modal<ServiceData>
            isOpen={isOpen}
            onClose={onClose}
            data={data}
            fields={serviceFields}
            onSave={(data) => {
                onSave(data);
                onClose();
            }
            }
            title={serviceData === undefined ? "Add New Service" : readonly ? "Service Details" : "Edit Service"}
            readonly={readonly}
        />
    );
};

export default ServiceModal;