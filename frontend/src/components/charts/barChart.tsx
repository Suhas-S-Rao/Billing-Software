import type { ChartOptions } from "chart.js";
import { Bar } from "react-chartjs-2";
import { chartColors } from "../../constants";
import type { BarChartProps } from "../../types";

const BarChart = ({ datasets, stacked = false, valueType = "number" }: BarChartProps) => {

    const labels = datasets[0]?.data.map(d => d.x);

    const chartData = {
        labels,
        datasets: datasets.map(ds => ({
            label: ds.label,
            data: ds.data.map(d => d.y),
            backgroundColor: chartColors[ds.color],
            borderWidth: 0,
            borderRadius: 6
        }))
    };

    const options: ChartOptions<"bar"> = {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
            padding: {
                bottom: 10
            }
        },
        plugins: {
            legend: {
                position:"bottom",
                display: datasets.length > 1,
                labels: {
                    padding: 40
                }
            },

            tooltip: {
                callbacks: {
                    label: (context) => {
                        const value = context.raw as number;

                        return valueType === "rupees"
                            ? `₹ ${value.toLocaleString("en-IN")}`
                            : value.toLocaleString("en-IN");
                    }
                }
            }
        },
        scales: {
            x: {
                stacked,
                type: "category",
                grid: {
                    display: false
                },
                ticks: {
                    color: "#000000"
                }
            },
            y: {
                stacked,
                beginAtZero: true,
                ticks: {
                    callback: (value) => {
                        const num = Number(value);
                        return valueType === "rupees"
                            ? `₹ ${num.toLocaleString("en-IN")}`
                            : num.toLocaleString("en-IN");
                    },
                    color: "#000000"
                }
            }
        }
    };

    return (
        <div className="h-full w-full">
            <Bar data={chartData} options={options} />
        </div>
    );
};

export default BarChart;