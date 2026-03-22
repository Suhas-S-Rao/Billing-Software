import { useMemo, useState } from "react";
import { api } from "../api/api";
import TableFilters from "../components/tableFilters";
import { classes } from "../constants";
import { useData } from "../context/dataContext";
import ClientModal from "../modals/client";
import type { ClientData, Status } from "../types";

const Clients = () => {
    const [isClientModalOpen, setIsClientModalOpen] = useState<boolean>(false);
    const [search, setSearch] = useState<string>("");
    const [statusFilter, setStatusFilter] = useState<Status>("Active");
    const [selectedClient, setSelectedClient] = useState<ClientData | undefined>();
    const [readonly, setReadonly] = useState<boolean>(false);
    const { clients, setClients } = useData();

    const onSave = async (clientData: ClientData) => {
        if (!clientData.id) {
            const createdClient = await api.createClient(clientData);
            setClients(prev => [...prev, createdClient]);
        }
        else {
            const updatedClient = await api.updateClient(clientData);
            setClients(prev =>
                prev.map(client =>
                    client.id === updatedClient.id
                        ? updatedClient  
                        : client
                )
            );
        }
    };

    const filteredClients = useMemo(() => {
        const q = search.trim().toLowerCase();
        return clients.filter((client) =>
            (statusFilter === "All" || client.status === statusFilter) &&
            (!q ||
                client.name.toLowerCase().includes(q) ||
                client.address.toLowerCase().includes(q) ||
                client.phone.toLowerCase().includes(q) ||
                (client.pan ?? "").toLowerCase().includes(q) ||
                (client.gstin ?? "").toLowerCase().includes(q))
        );
    }, [search, statusFilter, clients]);

    const resetModalData = () => {
        setIsClientModalOpen(false);
        setReadonly(false);
        setSelectedClient(undefined);
    }

    return (
        <>
            <div className="bg-white rounded-lg border border-gray-200">
                <TableFilters
                    searchText={search}
                    onSearchInput={(searchText) => setSearch(searchText)}
                    placeholder="Search clients by Name, Address, Phone, PAN, GSTIN..."
                    status={statusFilter}
                    onStatusChange={(status) => setStatusFilter(status)}
                    addBtnLabel="Add Client"
                    onBtnClick={() => setIsClientModalOpen(true)}
                />
                <div className="max-h-[500px] md:max-h-[650px] xl:max-h-[750px] overflow-y-auto">
                    <table className="w-full text-sm">
                        <thead className="sticky top-0 bg-emerald-50 border-b border-gray-200">
                            <tr>
                                <th className={`${classes.columnHeader} w-[20%]`}>Client Name</th>
                                <th className={`${classes.columnHeader} w-[20%]`}>Address</th>
                                <th className={`${classes.columnHeader} w-[10%]`}>Phone</th>
                                <th className={`${classes.columnHeader} w-[10%]`}>PAN</th>
                                <th className={`${classes.columnHeader} w-[10%]`}>GSTIN</th>
                                <th className={`${classes.columnHeader} w-[10%]`}>Status</th>
                                <th className={`${classes.columnHeader} w-[10%]`}>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredClients.length > 0 ? (
                                filteredClients.map((client) => (
                                    <tr key={client.id} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 font-medium text-gray-800">
                                            {client.name}
                                        </td>
                                        <td className="px-6 py-4 text-gray-800 whitespace-pre-line">
                                            {client.address}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 text-center">
                                            {client.phone}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 text-center">
                                            {client.pan || "-"}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 text-center">
                                            {client.gstin || "-"}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${client.status === "Active" ? "bg-emerald-500 text-white" : "bg-gray-200 text-gray-600"}`}>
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
                                    <td colSpan={7} className="px-6 py-5 text-center text-gray-500 text-sm">
                                        {clients.length === 0 ? "No clients found" : "No results match your search"}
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