import { classes } from "../constants";
import type { ToggleButtonProps } from "../types";

const ToggleButton = ({ status, onToggle, labels, label, required, disabled }: ToggleButtonProps) => {
    const cursorClass = !disabled ? "cursor-pointer" : "";
    const labelColor = disabled ? "text-gray-500" : "";
    return (
        <div>
            {label && (
                <label className={`${classes.label} ${labelColor}`}>
                    {label} {required && <span className="text-red-900">*</span>}
                </label>
            )}
            <div className="flex items-center gap-1 md:gap-2 xl:gap-3">
                {labels && (
                    <span className={`${!status ? "font-semibold" : ""} text-xs md:text-sm xl:text-base ${disabled ? "text-gray-400" : "text-gray-700"}`}>
                        {labels[0]}
                    </span>
                )}
                <button
                    type="button"
                    disabled={disabled}
                    onClick={!disabled ? onToggle : undefined}
                    className={`relative inline-flex h-5 w-9 md:h-6 md:w-12 xl:h-7 xl:w-14 items-center rounded-full transition-colors ${cursorClass} ${status ? "bg-emerald-500" : "bg-gray-300"} ${disabled ? "opacity-50 cursor-default" : ""}`}
                >
                    <span
                        className={`inline-block h-3 w-3 md:h-4 md:w-4 xl:h-5 xl:w-5 transform rounded-full bg-white transition ${status ? "translate-x-5 md:translate-x-7 xl:translate-x-8" : "translate-x-1"}`}
                    />
                </button>
                {labels && (
                    <span className={`${status ? "font-semibold" : ""} text-xs md:text-sm xl:text-base ${disabled ? "text-gray-400" : "text-gray-700"}`}>
                        {labels[1]}
                    </span>
                )}
            </div>
        </div>
    );
};

export default ToggleButton;