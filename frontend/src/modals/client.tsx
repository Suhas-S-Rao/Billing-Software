import { useEffect, useState } from "react";
import { defaultClientData } from "../defaultValues";
import type { ClientData, ClientModalProps, ModalFields } from "../types";
import Modal from "./modal";

const ClientModal = ({ isOpen = false, onClose, clientData, onSave, readonly = false }: ClientModalProps) => {
    const clientFields: ModalFields<ClientData>[] = [
        { label: "ClientName", name: "name", type: "text", required: true },
        { label: "Phone", name: "phone", type: "tel", required: true },
        { label: "Email", name: "email", type: "email", required: false },
        { label: "PAN", name: "pan", type: "text", required: false },
        { label: "GSTIN", name: "gstin", type: "text", required: false },
        { label: "Address", name: "address", type: "textarea", required: false },
        { label: "Notes", name: "notes", type: "textarea", required: false },
        { label: "Status", name: "status", type: "toggle", required: false, values: ["Inactive", "Active"] }
    ];
    const [data, setData] = useState<ClientData>(clientData ?? defaultClientData);

    useEffect(() => {
        if (clientData) {
            setData(clientData);
        } else {
            setData(defaultClientData);
        }
    }, [clientData]);

    if (!isOpen) {
        return null
    };

    return (
        <Modal<ClientData>
            isOpen={isOpen}
            onClose={onClose}
            data={data}
            fields={clientFields}
            onSave={(data) => {
                onSave(data);
                onClose();
            }}
            title={clientData === undefined ? "Add New Service" : readonly ? "Service Details" : "Edit Service"}
            readonly={readonly}
        />
    );
};

export default ClientModal;