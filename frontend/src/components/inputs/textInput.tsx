import { classes } from "../../constants";
import type { TextInputProps } from "../../types";

const TextInput = ({ label, required, onChange, value, disabled, placeholder, type="text" }: TextInputProps) => {
    return (
        <div>
            {label &&
                <label className={`${classes.label} ${disabled ? "text-gray-500" : ""}`}>
                    {label} {required && <span className="text-red-900">*</span>}
                </label>
            }
            <input
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                required={required}
                type={type}
                className={`${classes.input} px-2 lg:px-3 h-9 md:h-10 xl:h-11 text-xs md:text-sm xl:text-base`}
                disabled={disabled}
                title={value}
            />
        </div>
    );
};

export default TextInput;