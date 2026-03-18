import Chart from "../components/charts/chart";

const Reports = () => {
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
                                    { x: ["Mar", "2026"], y: 22000 }
                                ],
                                color: "royalBlue"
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
                                    { x: ["Mar", "2026"], y: 2200 }
                                ],
                                color: "teal"
                            }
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
                            { label: "Cheque", value: 10000, color: "cyan" }
                        ]}
                    />
                </div>

                {/* Bottom Full Width Section */}
                <div className="col-span-1 md:col-span-2 bg-white border rounded-lg min-h-[250px] md:min-h-[300px] xl:min-h-[400px]">
                    {/* future chart / table */}
                </div>

            </div>
        </>
    );
};

export default Reports;