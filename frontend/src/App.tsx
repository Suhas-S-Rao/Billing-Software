import { Route, Routes } from "react-router-dom";
import "./App.css";

import Header from "./components/header";
import PageHeader from "./components/pageHeader";
import SideMenu from "./components/sideMenu";
import Clients from "./pages/clients";
import Dashboard from "./pages/dashboard";
import Invoices from "./pages/invoices";
import Reports from "./pages/reports";
import Services from "./pages/services";
import Settings from "./pages/settings";
import Support from "./pages/support";

const App = () => {
    return (
        <div className="flex flex-1 bg-gray-50 h-full overflow-hidden">
            <SideMenu />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header />

                {/* ✅ Scroll works here */}
                <main className="flex-1 overflow-auto p-4 md:p-5 xl:p-6 space-y-4 md:space-y-5 xl:space-y-6">
                    <PageHeader />
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/Dashboard" element={<Dashboard />} />
                        <Route path="/Clients" element={<Clients />} />
                        <Route path="/Services" element={<Services />} />
                        <Route path="/Invoices" element={<Invoices />} />
                        <Route path="/Settings" element={<Settings />} />
                        <Route path="/Reports" element={<Reports />} />
                        <Route path="/Support" element={<Support />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
};

export default App;
