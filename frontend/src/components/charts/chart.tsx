import type { BarChartDataset, PieChartDataset } from "../../types";
import SectionHeader from "../sectionHeader";
import BarChart from "./barChart";
import PieChart from "./pieChart";

type ChartProps =
    {
        header: string
        chart: "bar" | "stackBar"
        data: BarChartDataset[]
        valueType: "rupees" | "number"
    }
    | {
        header: string
        chart: "pie"
        data: PieChartDataset[]
        valueType: "rupees" | "number"
    };

const Chart = ({ header, chart, data, valueType }: ChartProps) => {

    return (
        <>
                <SectionHeader header={header}/>
                <div className="h-125 p-6">
                    {(chart === "bar" || chart === "stackBar") &&
                        <BarChart datasets={data} stacked={chart === "stackBar"} valueType={valueType} />
                    }
                    {chart === "pie" &&
                        <PieChart datasets={data} valueType={valueType} />
                    }
                </div>
        </>
    );
};

export default Chart;