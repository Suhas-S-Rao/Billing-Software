import { classes } from "../../constants";
import type { TextInputProps } from "../../types";

const TextInput = ({ label, required, onChange, value, disabled, placeholder, type="text" }: TextInputProps) => {
    return (
        <div>
            {label &&
                <label className={`${classes.label} ${disabled ? "text-gray-500" : ""}`}>{label} {required && <span className="text-red-900">*</span>}</label>
            }
            <input
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                required={required}
                type={type}
                className={classes.input}
                disabled={disabled}
                title={value}
            />
        </div>
    );
};

export default TextInput;
