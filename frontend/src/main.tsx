import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.tsx";
import TitleBar from "./components/titleBar.tsx";
import { DataProvider } from "./context/dataContext.tsx";
import { LoaderProvider } from "./hooks/useLoader.tsx";
import { ToastProvider } from "./hooks/useToast.tsx";
import "./index.css";
import "../../node_modules/remixicon/fonts/remixicon.css";
import "./utils/chartConfig";
createRoot(document.getElementById("root")!).render(
    <>
        <div className="flex flex-col h-screen overflow-hidden">
            <ToastProvider>
                <LoaderProvider>
                    <DataProvider>
                        <HashRouter>
                            <TitleBar />
                            <App />
                        </HashRouter>
                    </DataProvider>
                </LoaderProvider>
            </ToastProvider>
        </div>
    </>,
);
