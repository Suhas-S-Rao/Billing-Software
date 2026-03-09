import { useState, useMemo, useEffect } from "react";
import ServiceModal from "../modals/service";
import type { ServiceData } from "../types";
import { servicesDataTemp } from "../constants";

const Services = () => {
    const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [servicesDetails, setServicesDetails] = useState<ServiceData[]>([]);
    const [selectedService, setSelectedService] = useState<ServiceData | undefined>();
    const [readonly, setReadonly] = useState(false);

    useEffect(() => {
        setServicesDetails(servicesDataTemp);
    }, []);

    const onSave = (serviceData: ServiceData) => {
        if (!serviceData.id) {
            setServicesDetails(prev => [
                ...prev,
                { ...serviceData, id: crypto.randomUUID() }
            ]);
        } else {
            setServicesDetails(prev =>
                prev.map(x => (x.id === serviceData.id ? serviceData : x))
            );
        }
    };

    const filteredServices = useMemo(() => {
        const q = search.trim().toLowerCase();

        if (!q) return servicesDetails;

        return servicesDetails.filter(service =>
            service.name.toLowerCase().includes(q) ||
            (service.description ?? "").toLowerCase().includes(q)
        );
    }, [search, servicesDetails]);

    const resetModalData = () => {
        setIsServiceModalOpen(false);
        setReadonly(false);
        setSelectedService(undefined);
    };

    return (
        <>
            <div className="bg-white rounded-lg border border-gray-200">
                <div className="flex gap-2 p-4 border-b border-gray-200 h-18">
                    <div className="relative flex-1">
                        <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>

                        <input
                            placeholder="Search services by name or description..."
                            className="w-full h-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1"
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <button
                        onClick={() => setIsServiceModalOpen(true)}
                        className="h-full bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                    >
                        <i className="ri-add-line"></i>
                        <span className="text-sm font-medium">Add Service</span>
                    </button>
                </div>

                <div className="max-h-[500px] overflow-y-auto">
                    <table className="w-full text-sm">
                        <thead className="sticky top-0 bg-emerald-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">
                                    Service Name
                                </th>

                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">
                                    Description
                                </th>

                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">
                                    Price
                                </th>

                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">
                                    Status
                                </th>

                                <th className="px-6 py-3 text-center font-semibold text-gray-600 uppercase">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredServices.length > 0 ? (
                                filteredServices.map(service => (
                                    <tr key={service.id} className="hover:bg-gray-50 transition">

                                        <td className="px-6 py-4 font-medium text-gray-800">
                                            {service.name}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600 whitespace-pre-line">
                                            {service.description || "-"}
                                        </td>

                                        <td className="px-6 py-4 text-center font-medium text-gray-700">
                                            ₹ {service.price}
                                        </td>

                                        <td className="px-6 py-4 text-center">
                                            <span
                                                className={`px-2.5 py-1 rounded-full text-xs font-semibold ${service.status === "Active"
                                                    ? "bg-emerald-500 text-white"
                                                    : "bg-gray-200 text-gray-600"
                                                    }`}
                                            >
                                                {service.status}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex justify-center gap-2 items-center">

                                                <button
                                                    onClick={() => {
                                                        setSelectedService(service);
                                                        setReadonly(true);
                                                        setIsServiceModalOpen(true);
                                                    }}
                                                    className="p-2 rounded-md hover:bg-gray-100 text-gray-600 cursor-pointer"
                                                >
                                                    <i className="ri-eye-line text-lg"></i>
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setSelectedService(service);
                                                        setIsServiceModalOpen(true);
                                                    }}
                                                    className="p-2 rounded-md hover:bg-blue-50 text-blue-600 cursor-pointer"
                                                >
                                                    <i className="ri-edit-line text-lg"></i>
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-5 text-center text-gray-500 text-sm">
                                        {servicesDetails.length === 0
                                            ? "No services found"
                                            : "No results match your search"}
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>
            </div>

            <ServiceModal
                isOpen={isServiceModalOpen}
                onClose={resetModalData}
                onSave={onSave}
                serviceData={selectedService}
                readonly={readonly}
            />
        </>
    );
};

export default Services;