import { classes } from "../../constants";
import type { UploadImageProps } from "../../types";

const UploadImage = ({ label, required, onChange, previewSize = "h-36", preview, disabled, buttonLabel }: UploadImageProps) => {
    return (
        <div>
            {label &&
                <label className={`${classes.label} ${disabled ? "text-gray-500" : ""}`}>
                    {label} {required && <span className="text-red-900">*</span>}
                </label>
            }
            <div className="flex flex-col gap-2 md:gap-3 xl:gap-4 w-max">
                {preview && (
                    <img
                        src={`${preview}?v=${Date.now()}`}
                        className={`${previewSize} md:h-40 xl:h-44 ${disabled ? "opacity-50" : "opacity-100"} max-w-full object-contain border rounded-lg p-1`}
                        alt="Preview"
                    />
                )}
                <label className={`${classes.secondaryButton} flex items-center gap-1 md:gap-2 xl:gap-3 text-xs md:text-sm xl:text-base px-3 md:px-4 xl:px-5 py-1.5 md:py-2 w-max ${disabled ? "cursor-default opacity-75 pointer-events-none" : ""}`}>
                    <i className="ri-upload-2-line text-sm md:text-base xl:text-lg"></i>
                    {buttonLabel}
                    <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(event) => onChange(event.target.files?.[0])}
                        disabled={disabled}
                    />
                </label>
            </div>
        </div>
    );
};

export default UploadImage;