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

            <div className="flex items-center gap-2">

                {labels && (
                    <span className={`${!status ? "font-semibold" : ""} text-sm ${disabled ? "text-gray-400" : "text-gray-700"}`}>
                        {labels[0]}
                    </span>
                )}

                <button
                    type="button"
                    disabled={disabled}
                    onClick={!disabled ? onToggle : undefined}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${cursorClass} ${status ? "bg-emerald-500" : "bg-gray-300"} ${disabled ? "opacity-50 cursor-default" : ""}`}
                >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${status ? "translate-x-6" : "translate-x-1"}`} />
                </button>

                {labels && (
                    <span className={`${status ? "font-semibold" : ""} text-sm ${disabled ? "text-gray-400" : "text-gray-700"}`}>
                        {labels[1]}
                    </span>
                )}

            </div>
        </div>
    );
};

export default ToggleButton;