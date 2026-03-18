import { classes } from "../../constants";
import type { NumberInputProps } from "../../types";

const NumberInput = ({ label, required, onChange, value, disabled, placeholder, min, max }: NumberInputProps) => {
    return (
        <div>
            {label &&
                <label className={`${classes.label} ${disabled ? "text-gray-500" : ""}`}>
                    {label} {required && <span className="text-red-900">*</span>}
                </label>
            }
            <input
                value={value}
                onChange={(event) => {
                    let val = Number(event.target.value);
                    if (max !== undefined && val > max) val = max;
                    if (min !== undefined && val < min) val = min;
                    if (!Number.isNaN(val)) {
                        onChange(Number(val.toFixed(2)));
                    }
                }}
                placeholder={placeholder}
                required={required}
                type="number"
                className={`${classes.input} h-9 md:h-10 xl:h-11 text-xs md:text-sm xl:text-base`}
                disabled={disabled}
                min={min}
                max={max}
            />
        </div>
    );
};

export default NumberInput;