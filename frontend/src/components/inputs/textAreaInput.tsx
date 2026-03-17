import { classes } from "../../constants";
import type { TextAreaInputProps } from "../../types";


const TextAreaInput = ({ label, required, onChange, value, disabled, placeholder }: TextAreaInputProps) => {
    return (
        <div>
            {label &&
                <label className={`${classes.label} ${disabled ? "text-gray-500" : ""}`}>{label} {required && <span className="text-red-900">*</span>}</label>
            }
            <textarea
                value={value}
                onChange={(event) => onChange(event.target.value)}
                rows={3}
                placeholder={placeholder}
                className={classes.input}
                disabled={disabled}
            />
        </div>
    );
};

export default TextAreaInput;
