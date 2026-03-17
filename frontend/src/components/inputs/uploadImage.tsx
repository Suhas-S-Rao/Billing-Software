import { classes } from "../../constants";
import type { UploadImageProps } from "../../types";

const UploadImage = ({ label, required, onChange, previewSize = "h-36", preview, disabled, buttonLabel }: UploadImageProps) => {
    return (
        <div>
            {label &&
                <label className={`${classes.label} ${disabled ? "text-gray-500" : ""}`}>{label} {required && <span className="text-red-900">*</span>}</label>
            }
            <div className="flex flex-col gap-3 w-max">
                {preview && (
                    <img
                        src={`${preview}?v=${Date.now()}`}
                        className={`${previewSize} ${disabled ? "opacity-50" : "opacity-100"} max-w-full object-contain border rounded-lg p-1`}
                        alt="Preview"
                    />
                )}
                <label className={`${classes.secondaryButton} flex items-center gap-2 w-max ${disabled ? "cursor-default opacity-75 pointer-events-none" : ""}`} >
                    <i className="ri-upload-2-line"></i>
                    {buttonLabel}
                    <input type="file" accept="image/*" className="hidden" onChange={(event) => onChange(event.target.files?.[0])} disabled={disabled} />
                </label>
            </div>
        </div>
    );
};

export default UploadImage;
