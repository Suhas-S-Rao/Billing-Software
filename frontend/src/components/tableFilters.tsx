import { classes, STATUS } from "../constants";
import type { Status } from "../types";

type TableFilterProps = {
    status: Status
    addBtnLabel: string
    searchText: string
    placeholder:string
    onSearchInput: (searchText: string) => void
    onStatusChange: (status: Status) => void
    onBtnClick: () => void
}

const TableFilters = ({ status, addBtnLabel, searchText, placeholder, onSearchInput, onStatusChange, onBtnClick }: TableFilterProps) => {
    return (
        <>
            <div className="flex gap-2 p-4 border-b border-gray-200 h-18">
                <div className="relative flex-1">
                    <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <input
                        placeholder={placeholder}
                        className={`${classes.input} pl-10`}
                        type="text"
                        value={searchText}
                        onChange={(e) => onSearchInput(e.target.value)}
                    />
                </div>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-full">
                    {STATUS.map((stat, index) => (
                        <button
                            key={stat}
                            onClick={() => onStatusChange(stat)}
                            className={`px-3 text-xs h-full cursor-pointer transition-colors ${index !== 0 ? "border-l border-gray-200" : ""} ${status === stat ? "bg-emerald-500 text-white font-semibold" : "bg-white text-gray-600 hover:bg-emerald-50"}`}
                        >
                            {stat}
                        </button>
                    ))}
                </div>
                <button
                    onClick={onBtnClick}
                    className={classes.primaryButton}
                >
                    <i className="ri-add-line pr-3 text-lg"></i>
                    <span className="text-sm font-medium">{addBtnLabel}</span>
                </button>
            </div>
        </>
    )
}

export default TableFilters;