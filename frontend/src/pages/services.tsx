import { useMemo, useState } from "react";
import { api } from "../api/api";
import TableFilters from "../components/tableFilters";
import { classes } from "../constants";
import { useData } from "../context/dataContext";
import { numberFormat } from "../helper";
import ServiceModal from "../modals/service";
import type { ServiceData, Status } from "../types";

const Services = () => {
    const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<Status>("All");
    const [selectedService, setSelectedService] = useState<ServiceData | undefined>();
    const [readonly, setReadonly] = useState(false);

    const { services, setServices } = useData();

    const onSave = async (serviceData: ServiceData) => {
        if (!serviceData.id) {
            const createdService = await api.createService(serviceData);
            setServices(prev => [...prev, createdService]);
        }
        else {
            const updatedService = await api.updateService(serviceData);
            setServices(prev =>
                prev.map(service =>
                    service.id === updatedService.id
                        ? updatedService
                        : service
                )
            );
        }
    };
    const filteredServices = useMemo(() => {
        const q = search.trim().toLowerCase();

        return services.filter(service =>
            (statusFilter === "All" || service.status === statusFilter) &&
            (!q ||
                service.name.toLowerCase().includes(q) ||
                (service.description ?? "").toLowerCase().includes(q))
        );
    }, [search, services, statusFilter]);

    const resetModalData = () => {
        setIsServiceModalOpen(false);
        setReadonly(false);
        setSelectedService(undefined);
    };

    return (
        <>
            <div className="bg-white rounded-lg border border-gray-200">
                {/* Filters */}
                <TableFilters
                    searchText={search}
                    onSearchInput={(searchText) => setSearch(searchText)}
                    placeholder="Search services by Name, Description..."
                    status={statusFilter}
                    onStatusChange={(status) => setStatusFilter(status)}
                    addBtnLabel="Add Service"
                    onBtnClick={() => setIsServiceModalOpen(true)}
                />
                {/* Table */}
                <div className="max-h-[500px] md:max-h-[650px] xl:max-h-[750px] overflow-auto">
                    <div className="min-w-[1000px]">
                        <table className="w-full text-xs md:text-sm xl:text-base">
                            {/* Header */}
                            <thead className="sticky top-0 bg-emerald-50 border-b border-gray-200 z-10">
                                <tr>
                                    <th className={`${classes.columnHeader} w-[20%]`}>Service Name</th>
                                    <th className={`${classes.columnHeader} w-[20%]`}>Description</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>Price</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>SGST %</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>CGST %</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>IGST %</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>Status</th>
                                    <th className={`${classes.columnHeader} w-[10%]`}>Actions</th>
                                </tr>
                            </thead>
                            {/* Body */}
                            <tbody className="divide-y divide-gray-100">
                                {filteredServices.length > 0 ? (
                                    filteredServices.map(service => (
                                        <tr key={service.id} className="hover:bg-gray-50 transition">
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3 font-medium text-gray-800">
                                                {service.name}
                                            </td>
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3 text-gray-600 whitespace-pre-line">
                                                {service.description || "-"}
                                            </td>
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3 text-center font-medium text-gray-700">
                                                ₹{numberFormat(service.price)}
                                            </td>
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3 text-center">
                                                {numberFormat(service.sgst)}
                                            </td>
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3 text-center">
                                                {numberFormat(service.cgst)}
                                            </td>
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3 text-center">
                                                {numberFormat(service.igst)}
                                            </td>
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3 text-center">
                                                <span className={`px-2 md:px-2.5 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs xl:text-sm font-semibold ${service.status === "Active" ? "bg-emerald-500 text-white" : "bg-gray-200 text-gray-600"}`}>
                                                    {service.status}
                                                </span>
                                            </td>
                                            <td className="px-3 md:px-4 xl:px-6 py-2 md:py-3">
                                                <div className="flex justify-center gap-1 md:gap-2 items-center">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedService(service);
                                                            setReadonly(true);
                                                            setIsServiceModalOpen(true);
                                                        }}
                                                        className="p-1.5 md:p-2 rounded-md hover:bg-gray-100 text-gray-600 cursor-pointer"
                                                    >
                                                        <i className="ri-eye-line text-base md:text-lg"></i>
                                                    </button>

                                                    <button
                                                        onClick={() => {
                                                            setSelectedService(service);
                                                            setIsServiceModalOpen(true);
                                                        }}
                                                        className="p-1.5 md:p-2 rounded-md hover:bg-blue-50 text-blue-600 cursor-pointer"
                                                    >
                                                        <i className="ri-edit-line text-base md:text-lg"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={8} className="px-4 md:px-6 py-4 md:py-5 text-center text-gray-500 text-xs md:text-sm xl:text-base">
                                            {services.length === 0 ? "No services found" : "No results match your search"}
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>
                    </div>
                </div>
            </div>

            {/* Modal */}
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