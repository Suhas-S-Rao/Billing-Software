import type { ChartOptions } from "chart.js";
import { Pie } from "react-chartjs-2";
import { chartColors } from "../../constants";
import type { PieChartProps } from "../../types";
import { numberFormat } from "../../helper";

const PieChart = ({ datasets, valueType = "number" }: PieChartProps) => {
    const chartData = {
        labels: datasets.map(d => d.label),
        datasets: [
            {
                data: datasets.map(d => d.value),
                backgroundColor: datasets.map((c) => chartColors[c.color]),
                borderWidth: 1
            }
        ]
    };

    const options: ChartOptions<"pie"> = {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
            padding: {
                bottom: 10
            }
        },
        plugins: {
            legend: {
                position: "bottom",
                labels: {
                    color: "#000000",
                    padding: 40,
                    font: {
                        size: 14,
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: (context) => {
                        const value = context.raw as number;
                        return valueType === "rupees" ? `₹${numberFormat(value)}` : numberFormat(value);
                    }
                }
            }
        }
    };

    return (
        <div className="h-full w-full">
            <Pie data={chartData} options={options} />
        </div>
    );
};

export default PieChart;