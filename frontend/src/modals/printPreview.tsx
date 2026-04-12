import { useEffect, useState } from "react";
import SearchableSelect from "../components/inputs/searchableSelect";
import PrintPreview from "../components/printPreview/printPreview";
import { classes } from "../constants";
import { useData } from "../context/dataContext";
import type { InvoiceData } from "../types";

type PrintPreviewModalProps = {
    isOpen: boolean;
    data: InvoiceData;
    onClose: () => void;
};

const PrintPreviewModal = ({ data, onClose, isOpen }: PrintPreviewModalProps) => {
    const { printSettings, companySettings } = useData();
    const [paperSize, setPaperSize] = useState<string>("A4");
    const paperSizeOptions = printSettings.map((print) => ({ id: print.paperSize, value: print.paperSize }));
    const setting = printSettings.find((x) => x.paperSize === paperSize) ?? printSettings[0];
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") {
                e.preventDefault();
                if (isOpen) {
                    window.electronAPI.window.print();
                }
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);
    if (!isOpen) return null;
    return (
        <div id="print-preview-modal" className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 h-[100vh] mt-12">
            <div className="flex flex-col bg-white rounded-xl w-full max-w-[50vw] shadow-lg flex flex-col h-[90vh]">
                <div className={classes.modalHeader}>
                    <h2 className="font-bold text-gray-900 text-lg md:text-xl xl:text-2xl">Print Preview</h2>
                </div>
                <div className="flex-1 flex flex-col p-6 w-full bg-gray-50 gap-5 overflow-hidden">
                    <SearchableSelect options={paperSizeOptions} value={paperSize} label="Paper" onChange={(val) => setPaperSize(val)} />
                    <div className="flex w-full h-full justify-center overflow-auto">
                        <PrintPreview key={paperSize + data.id} printSettings={setting} companySettings={companySettings} data={data} settingsPreview={false} />
                    </div>
                </div>
                <div className={`${classes.modalFooter} flex flex-col md:flex-row gap-2 md:gap-3`}>
                    <button onClick={onClose} className={`${classes.secondaryButton} w-full md:w-auto`}>
                        Cancel
                    </button>
                    <button form="modal-form" className={`${classes.primaryButton} w-full md:w-auto`} onClick={() => window.electronAPI.window.print()}>
                        Print
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PrintPreviewModal;
