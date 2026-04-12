import React, { createContext, useContext, useState } from "react";
import Loader from "../components/loader";

type LoaderContextType = {
    show: (id: string) => void;
    hide: (id?: string) => void;
};

const LoaderContext = createContext<LoaderContextType | null>(null);

export const LoaderProvider = ({ children }: { children: React.ReactNode }) => {
    const [ids, setIds] = useState<string[]>([]);

    const show = (id?: string) => {
        if (id) {
            setIds((prev) => [...prev, id]);
        }
    };

    const hide = (id?: string) => {
        setTimeout(() => {
            if (id) {
                setIds((prev) => prev.filter((x) => x !== id));
            } else {
                setIds([]);
            }
        }, 3000);
    };

    return (
        <LoaderContext.Provider value={{ show, hide }}>
            {children}

            {ids.length > 0 && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm mt-12">
                    <Loader />
                </div>
            )}
        </LoaderContext.Provider>
    );
};

export const useLoader = () => {
    const context = useContext(LoaderContext);
    if (!context) throw new Error("useLoader must be used within LoaderProvider");
    return context;
};
