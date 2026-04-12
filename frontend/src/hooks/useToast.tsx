import { createContext, useContext, useState, useCallback } from "react";

type ToastType = "success" | "error" | "info";

type Toast = {
    id: string;
    message: string;
    type: ToastType;
};

type ToastContextType = {
    showToast: (message: string, type?: ToastType) => void;
};

const ToastContext = createContext<ToastContextType | null>(null);

const typeStyles = {
    success: "bg-emerald-500",
    error: "bg-red-500",
    info: "bg-blue-500",
};

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const removeToast = (id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    const showToast = useCallback((message: string, type: ToastType = "info") => {
        const id = Date.now().toString() + Math.random() * 17;
        setToasts((prev) => [...prev, { id, message, type }]);
        setTimeout(() => removeToast(id), 5000);
    }, []);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div className="fixed top-15 right-10 z-50 flex flex-col gap-3 w-[25%]">
                {toasts.map((toast) => (
                    <ToastItem key={toast.id} {...toast} onClose={removeToast} />
                ))}
            </div>
        </ToastContext.Provider>
    );
};

const ToastItem = ({ id, message, type, onClose }: { id: string; message: string; type: "success" | "error" | "info"; onClose: (id: string) => void }) => {
    return (
        <div className={`flex items-start justify-between gap-3 px-4 py-3 text-white rounded-xl shadow-lg ${typeStyles[type]} animate-slide-in w-full`}>
            <span className="text-lg font-medium">{message}</span>
            <button onClick={() => onClose(id)} className="rounded-full cursor-pointer hover:shadow-[0_0_35px_rgba(255,255,255,1)] min-w-[2rem] min-h-[2rem] text-center">
                <i className="ri-close-line text-white text-lg"></i>
            </button>
        </div>
    );
};
export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) throw new Error("useToast must be used within ToastProvider");
    return context;
};
