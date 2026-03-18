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
                <SectionHeader header={title} />
                {data.length > 0 ? (
                    <></>
                ) : (
                    <div className="p-4 md:p-5 xl:p-6">
                        <p className="text-gray-500 text-center py-6 md:py-8 xl:py-10 text-xs md:text-sm xl:text-base">
                            {placeholder}
                        </p>
                    </div>
                )}
            </div>
        </>
    )
}

export default RecentActivity;