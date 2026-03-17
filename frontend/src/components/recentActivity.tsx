import type { RecentActivity as RecentActivityType } from "../types";
import SectionHeader from "./sectionHeader";
type RecentActivityProps = {
    recentActivityData: RecentActivityType
}
const RecentActivity = ({ recentActivityData }: RecentActivityProps) => {
    const { title, placeholder, data } = recentActivityData;

    return (
        <>
            <div className="bg-white rounded-lg border border-gray-200">
                <SectionHeader header={title}/>
                {data.length > 0 ?
                    <></> :
                    <div className="p-6">
                        <p className="text-sm text-gray-500 text-center py-8">{placeholder}</p>
                    </div>
                }
            </div>
        </>
    )
}

export default RecentActivity;