import Chart from "../components/charts/chart";
import SectionHeader from "../components/sectionHeader";
import { useData } from "../context/dataContext";
import { numberFormat } from "../helper";

const Reports = () => {
    const { clients, invoices } = useData();
    const pendingByClients = clients
        .map((client) => {
            const clientInvoices = invoices.filter((inv) => inv.clientId === client.id && inv.status !== "Cancelled" && inv.balance > 0);

            const totalPending = clientInvoices.reduce((sum, inv) => sum + (inv.balance || 0), 0);

            return {
                clientName: client.name,
                pendingInvoices: clientInvoices.length,
                totalPending,
            };
        })
        .filter((c) => c.totalPending > 0)
        .sort((a, b) => b.totalPending - a.totalPending);

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 xl:gap-5">
                {/* Bar Chart */}
                <div className="bg-white border rounded-lg min-h-[250px] md:min-h-[300px] xl:min-h-[350px] flex flex-col">
                    <Chart
                        header="Bar Chart"
                        chart="stackBar"
                        valueType="rupees"
                        data={[
                            {
                                label: "Revenue",
                                data: [
                                    { x: ["Apr", "2025"], y: 12000 },
                                    { x: ["May", "2025"], y: 18000 },
                                    { x: ["Jun", "2025"], y: 15000 },
                                    { x: ["Jul", "2025"], y: 22000 },
                                    { x: ["Aug", "2025"], y: 21000 },
                                    { x: ["Sep", "2025"], y: 17000 },
                                    { x: ["Oct", "2025"], y: 19500 },
                                    { x: ["Nov", "2025"], y: 20500 },
                                    { x: ["Dec", "2025"], y: 23000 },
                                    { x: ["Jan", "2026"], y: 20000 },
                                    { x: ["Feb", "2026"], y: 18000 },
                                    { x: ["Mar", "2026"], y: 22000 },
                                ],
                                color: "royalBlue",
                            },
                            {
                                label: "Tax",
                                data: [
                                    { x: ["Apr", "2025"], y: 1200 },
                                    { x: ["May", "2025"], y: 1800 },
                                    { x: ["Jun", "2025"], y: 1500 },
                                    { x: ["Jul", "2025"], y: 2200 },
                                    { x: ["Aug", "2025"], y: 2100 },
                                    { x: ["Sep", "2025"], y: 1700 },
                                    { x: ["Oct", "2025"], y: 1950 },
                                    { x: ["Nov", "2025"], y: 2050 },
                                    { x: ["Dec", "2025"], y: 2300 },
                                    { x: ["Jan", "2026"], y: 2000 },
                                    { x: ["Feb", "2026"], y: 1800 },
                                    { x: ["Mar", "2026"], y: 2200 },
                                ],
                                color: "teal",
                            },
                        ]}
                    />
                </div>
                {/* Pie Chart */}
                <div className="bg-white border rounded-lg min-h-[250px] md:min-h-[300px] xl:min-h-[350px] flex flex-col">
                    <Chart
                        header="Pie Chart"
                        chart="pie"
                        valueType="rupees"
                        data={[
                            { label: "Cash", value: 20000, color: "teal" },
                            { label: "UPI", value: 45000, color: "navyBlue" },
                            { label: "Bank Transfer", value: 30000, color: "orange" },
                            { label: "Cheque", value: 10000, color: "cyan" },
                        ]}
                    />
                </div>
                {/* Bottom Full Width Section */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                    {/* Header */}
                    <SectionHeader header="Payment Pending by Clients" subHeader="Sorted by highest pending" />

                    {/* Table */}
                    <div className="overflow-y-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-emerald-100 text-emerald-700 uppercase text-xs tracking-wider">
                                <tr>
                                    <th className="px-5 py-3 text-left">Client</th>
                                    <th className="px-5 py-3 text-center">Pending Invoices</th>
                                    <th className="px-5 py-3 text-right">Total Pending</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {pendingByClients.map((c, index) => (
                                    <tr key={index} className="hover:bg-emerald-50 transition">
                                        <td className="px-5 py-4 font-medium">{c.clientName}</td>
                                        <td className="px-5 py-4 text-center font-semibold">{c.pendingInvoices}</td>
                                        <td className="px-5 py-4 text-right font-semibold">₹{numberFormat(c.totalPending)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="px-5 py-3 bg-gray-50 text-sm text-gray-600 flex justify-between text-3xl">
                        <span>Total Clients: {pendingByClients.length}</span>
                        <span>Total Pending: ₹{numberFormat(pendingByClients.reduce((s, c) => s + c.totalPending, 0))}</span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Reports;
