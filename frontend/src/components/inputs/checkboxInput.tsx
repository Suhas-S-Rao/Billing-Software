import { classes } from "../../constants";

type CheckboxInputProps = {
    label?: string
    required?: boolean
    value: boolean
    onChange: (val: boolean) => void
    disabled?: boolean
    id?: string
};

const CheckboxInput = ({ label, required, onChange, value, disabled, id }: CheckboxInputProps) => {
    return (
        <div className="flex items-center gap-3">
            <input
                id={id}
                type="checkbox"
                className="mb-1"
                checked={value}
                onChange={(e) => onChange(e.target.checked)}
                disabled={disabled}
            />
            {label && (
                <label htmlFor={id} className={`${classes.label} ${disabled ? "cursor-default text-gray-500" : "cursor-pointer"}`}>{label} {required && <span className="text-red-900 ml-1">*</span>}</label>
            )}
        </div>
    );
};

export default CheckboxInput;