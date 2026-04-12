import { classes } from "../../constants";

type RadioInputProps = {
    label?: string;
    required?: boolean;
    value: string;
    onChange: (val: string) => void;
    options: string[];
    disabled?: boolean;
    orientation?: "row" | "col";
};

const RadioInput = ({ label, required, value, onChange, options, disabled, orientation = "row" }: RadioInputProps) => {
    return (
        <div className="flex flex-col w-full flex-1">
            {label && (
                <label className={`${classes.label} mb-2`}>
                    {label} {required && <span className="text-red-900 ml-1">*</span>}
                </label>
            )}

            <div className={`flex flex-${orientation} flex-wrap gap-3 w-full`}>
                {options.map((opt, index) => (
                    <div key={index} className="flex items-center">
                        <input type="radio" id={`${opt}-${index}`} name={opt} value={opt} checked={value === opt} onChange={() => onChange(opt)} disabled={disabled} className="mr-2 w-4 h-4 md:w-[18px] md:h-[18px] xl:w-5 xl:h-5 cursor-pointer disabled:cursor-default" />

                        <label htmlFor={`${opt}-${index}`} className={`${classes.label} ${disabled ? "cursor-default text-gray-500" : "cursor-pointer"} text-xs md:text-sm`}>
                            {opt}
                        </label>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RadioInput;
