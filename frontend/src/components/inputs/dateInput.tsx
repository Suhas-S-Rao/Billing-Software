import { classes } from "../../constants";
import { useRef } from "react";

type DateInputProps = {
    label?: string
    required?: boolean
    value?: Date
    onChange: (value: Date) => void
    disabled?: boolean
};

const DateInput = ({ label, required, onChange, value, disabled }: DateInputProps) => {
    const dateRef = useRef<HTMLInputElement>(null);
    const toDateInput = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };
    return (
        <div>
            {label &&
                <label className={`${classes.label} ${disabled ? "text-gray-500" : ""}`}>
                    {label} {required && <span className="text-red-900">*</span>}
                </label>
            }
            <div
                className={`${disabled ? "cursor-default" : "cursor-pointer"} relative`}
                onClick={() => {
                    if (!disabled) {
                        dateRef.current?.showPicker?.()
                    }
                }}
            >
                <input
                    ref={dateRef}
                    type="date"
                    value={value ? toDateInput(value) : ""}
                    onChange={(e) => onChange(new Date(e.target.value))}
                    disabled={disabled}
                    className={`${classes.input} select-none h-9 md:h-10 xl:h-11 text-xs md:text-sm xl:text-base pr-8 md:pr-9 xl:pr-10`}
                />
                <i className={`ri-calendar-line absolute right-2 md:right-3 top-1/2 -translate-y-1/2 text-sm md:text-base xl:text-lg ${disabled ? "text-gray-500" : ""}`}></i>
            </div>
        </div>
    );
};

export default DateInput;