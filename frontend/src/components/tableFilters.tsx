import { classes, STATUS } from "../constants";
import type { TableFilterProps } from "../types";

const TableFilters = ({ status, addBtnLabel, searchText, placeholder, onSearchInput, onStatusChange, onBtnClick }: TableFilterProps) => {
    return (
        <>
            <div className="flex gap-2 md:gap-3 xl:gap-4 p-3 md:p-4 xl:p-5 border-b border-gray-200 min-h-[56px] md:min-h-[64px] xl:min-h-[72px]">

                {/* Search */}
                <div className="relative flex-1">
                    <i className="ri-search-line absolute left-2 md:left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm md:text-base xl:text-lg"></i>
                    <input
                        placeholder={placeholder}
                        className={`${classes.input} pl-8 md:pl-10 text-xs md:text-sm xl:text-base h-full`}
                        type="text"
                        value={searchText}
                        onChange={(e) => onSearchInput(e.target.value)}
                    />
                </div>

                {/* Status Filter */}
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                    {STATUS.map((stat, index) => (
                        <button
                            key={stat}
                            onClick={() => onStatusChange(stat)}
                            className={`px-2 md:px-3 xl:px-4 py-1.5 md:py-2 h-full text-xs md:text-sm xl:text-base cursor-pointer transition-colors ${index !== 0 ? "border-l border-gray-200" : ""} ${status === stat ? "bg-emerald-500 text-white font-semibold" : "bg-white text-gray-600 hover:bg-emerald-50"}`}                        >
                            {stat}
                        </button>
                    ))}
                </div>

                {/* Add Button */}
                <button
                    onClick={onBtnClick}
                    className={`${classes.primaryButton} flex items-center px-3 md:px-4 xl:px-5 py-1.5 md:py-2`}
                >
                    <i className="ri-add-line pr-1 md:pr-2 xl:pr-3 text-base md:text-lg xl:text-xl"></i>
                    <span className="text-xs md:text-sm xl:text-base font-semibold whitespace-nowrap">
                        {addBtnLabel}
                    </span>
                </button>
            </div>
        </>
    )
}

export default TableFilters;