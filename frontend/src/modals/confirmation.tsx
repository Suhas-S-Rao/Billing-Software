import SectionHeader from "../components/sectionHeader";
import { classes } from "../constants";
import parse from "html-react-parser";
import type { ConfirmModalProps } from "../types";

const ConfirmModal = ({ isOpen, header, message, buttons }: ConfirmModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed h-[100vh] inset-0 z-[999] flex items-center justify-center mt-12">
            <div className="absolute inset-0 h-[100vh] bg-black/40" />
            <div className="relative bg-white rounded-2xl shadow-xl min-w-[50vw] ">
                <SectionHeader header={header} />
                <div className="text-sm text-gray-600 p-6">
                    {parse(message)}
                </div>
                <div className={`${classes.modalFooter} flex flex-col md:flex-row gap-2 md:gap-3`}>
                    {buttons.map((btn, idx) => (
                        <button
                            key={idx}
                            onClick={btn.onClick}
                            className={classes[`${btn.variant ?? "secondary"}Button`]}
                        >
                            {btn.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;