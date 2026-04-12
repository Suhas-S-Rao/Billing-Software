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
        <div className="flex items-center mb-2md:mb-3 xl:mb-4">
            <input
                id={id}
                type="checkbox"
                className="mb-[2px] md:mb-[3px] mr-2 md:mr-2 xl:mr-4 xl:mb-1 w-4 h-4 md:w-[18px] md:h-[18px] xl:w-5 xl:h-5 cursor-pointer disabled:cursor-default"
                checked={value}
                onChange={(e) => onChange(e.target.checked)}
                disabled={disabled}
            />
            {label && (
                <label
                    htmlFor={id}
                    className={`${classes.label} ${disabled ? "cursor-default text-gray-500" : "cursor-pointer"} text-xs md:text-sm`}
                >
                    {label} {required && <span className="text-red-900 ml-1">*</span>}
                </label>
            )}
        </div>
    );
};

export default CheckboxInput;