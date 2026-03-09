import { useState, useMemo, useEffect } from "react";
import ClientModal from "../modals/client";
import type { ClientData } from "../types";
import { clientsDataTemp } from "../constants";

const Clients = () => {
    const [isClientModalOpen, setIsClientModalOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [clientsDetails, setClientDetails] = useState<ClientData[]>([]);
    const [selectedClient, setSelectedClient] = useState<ClientData | undefined>();
    const [readonly, setReadonly] = useState<boolean>(false);
    useEffect(() => {
        setClientDetails(clientsDataTemp);
    }, []);
    const onSave = (clientData: ClientData) => {
        if (!clientData.id) {
            setClientDetails((prev) => [
                ...prev,
                { ...clientData, id: crypto.randomUUID() }
            ]);
        } else {
            setClientDetails((prev) =>
                prev.map((x) => (x.id === clientData.id ? clientData : x))
            );
        }
    };

    const filteredClients = useMemo(() => {
        const q = search.trim().toLowerCase();

        if (!q) return clientsDetails;

        return clientsDetails.filter((client) =>
            client.name.toLowerCase().includes(q) ||
            client.phone.toLowerCase().includes(q) ||
            (client.pan ?? "").toLowerCase().includes(q)
        );
    }, [search, clientsDetails]);

    const resetModalData = () => {
        setIsClientModalOpen(false);
        setReadonly(false);
        setSelectedClient(undefined);
    }
    return (
        <>
            <div className="bg-white rounded-lg border border-gray-200">
                <div className="flex gap-2 p-4 border-b border-gray-200 h-18">
                    <div className="relative flex-1">
                        <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>

                        <input
                            placeholder="Search clients by name, phone or PAN..."
                            className="w-full h-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1"
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <button
                        onClick={() => setIsClientModalOpen(true)}
                        className="h-full bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                    >
                        <i className="ri-add-line"></i>
                        <span className="text-sm font-medium">Add Client</span>
                    </button>
                </div>

                <div className="max-h-[500px] overflow-y-auto">
                    <table className="w-full text-sm">
                        <thead className="sticky top-0 bg-emerald-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">Client Name</th>
                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">Phone</th>
                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">PAN</th>
                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">GSTIN</th>
                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">Status</th>
                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredClients.length > 0 ? (
                                filteredClients.map((client) => (
                                    <tr key={client.id} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 font-medium text-gray-800">
                                            {client.name}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600 text-center">
                                            {client.phone}
                                        </td>

                                        <td className="px-6 py-4 font-mono text-gray-600 text-center">
                                            {client.pan || "-"}
                                        </td>

                                        <td className="px-6 py-4 font-mono text-gray-600 text-center">
                                            {client.gstin || "-"}
                                        </td>

                                        <td className="px-6 py-4 text-center">
                                            <span
                                                className={`px-2.5 py-1 rounded-full text-xs font-semibold ${client.status === "Active"
                                                    ? "bg-emerald-500 text-white"
                                                    : "bg-gray-200 text-gray-600"
                                                    }`}
                                            >
                                                {client.status}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex justify-center gap-2 items-center">
                                                <button onClick={() => { setSelectedClient(client); setReadonly(true); setIsClientModalOpen(true) }} className="p-2 rounded-md hover:bg-gray-100 text-gray-600 cursor-pointer">
                                                    <i className="ri-eye-line text-lg"></i>
                                                </button>

                                                <button onClick={() => { setSelectedClient(client); setIsClientModalOpen(true) }} className="p-2 rounded-md hover:bg-blue-50 text-blue-600 cursor-pointer">
                                                    <i className="ri-edit-line text-lg"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-6 py-5 text-center text-gray-500 text-sm"
                                    >
                                        {clientsDetails.length === 0
                                            ? "No clients found"
                                            : "No results match your search"}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <ClientModal
                isOpen={isClientModalOpen}
                onClose={resetModalData}
                onSave={onSave}
                clientData={selectedClient}
                readonly={readonly}
            />
        </>
    );
};

export default Clients;