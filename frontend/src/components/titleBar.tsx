import { useState } from "react";
import { useData } from "../context/dataContext";
import ConfirmModal from "../modals/confirmation";
import type { ConfirmModalProps } from "../types";
import { defaultConfirmationModalData } from "../defaultValues";
import favicon from "./../../../assets/Deyaka Favicon.svg";

const TitleBar = () => {
    const { loadData } = useData();
    const [confirmationModalData, setConfirmationModalData] = useState<ConfirmModalProps>(defaultConfirmationModalData);
    const onCloseClick = () => {
        setConfirmationModalData({
            isOpen: true,
            header: "Close Application",
            message: "If you have any unsaved changes, they will be lost. Are you sure you want to close the app?",
            buttons: [
                {
                    label: "Cancel",
                    variant: "secondary",
                    onClick: () => setConfirmationModalData(defaultConfirmationModalData),
                },
                {
                    label: "Close App",
                    variant: "danger",
                    onClick: () => {
                        setConfirmationModalData(defaultConfirmationModalData);
                        window.electronAPI.window.close();
                    },
                },
            ],
        });
    };
    return (
        <>
            <div id="title-bar" className="bg-emerald-600 text-white flex items-center justify-between px-4 py-2 select-none h-12" style={{ ["WebkitAppRegion" as any]: "drag" }}>
                <div className="flex gap-5 items-center">
                    <img alt="Logo" className="h-8 object-contain" src={favicon} style={{ filter: "invert(1)" }} />
                    <span className="font-bold text-xl">Deyaka</span>
                </div>
                <div className="flex gap-2" style={{ ["WebkitAppRegion" as any]: "no-drag" }}>
                    <button onClick={() => loadData()} className="hover:bg-emerald-300 px-2 py-1 cursor-pointer rotate-90" title="Reload">
                        <i className="ri-reset-right-line text-xl"></i>
                    </button>
                    <button onClick={() => window.electronAPI.window.minimize()} className="hover:bg-emerald-300 px-2 py-1 cursor-pointer" title="Minimize">
                        <i className="ri-separator text-xl"></i>
                    </button>
                    <button onClick={() => window.electronAPI.window.maximize()} className="hover:bg-emerald-300 px-2 py-1 cursor-pointer" title="Maximize">
                        <i className="ri-square-line text-xl"></i>
                    </button>
                    <button onClick={() => onCloseClick()} className="hover:bg-emerald-300 px-2 py-1 cursor-pointer" title="Close">
                        <i className="ri-close-line text-xl"></i>
                    </button>
                </div>
            </div>
            <ConfirmModal {...confirmationModalData} />
        </>
    );
};

export default TitleBar;
