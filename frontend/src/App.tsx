import { Route, Routes } from 'react-router-dom';
import './App.css';

import Header from './components/header';
import PageHeader from './components/pageHeader';
import SideMenu from './components/sideMenu';
import Clients from './pages/clients';
import Dashboard from './pages/dashboard';
import Invoices from './pages/invoices';
import Reports from './pages/reports';
import Services from './pages/services';
import Settings from './pages/settings';
import Support from './pages/support';

const App = () => {
    return (
        <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">

            {/* Title Bar */}
            <div
                className="bg-emerald-600 text-white flex items-center justify-between px-4 py-2 select-none h-12"
                style={{ ["WebkitAppRegion" as any]: "drag" }}
            >
                <div className='flex gap-5 items-center'>
                    <img alt="Logo" className="h-8 object-contain" src="./Deyaka Favicon.svg" style={{ filter: "invert(1)" }} />
                    <span className='font-bold text-xl'>Deyaka Billing</span>
                </div>

                <div
                    className="flex gap-2"
                    style={{ ["WebkitAppRegion" as any]: "no-drag" }}
                >
                    <button onClick={() => window.electronAPI.window.minimize()} className="hover:bg-emerald-300 px-2 py-1 cursor-pointer">
                        <i className="ri-separator text-xl"></i>
                    </button>

                    <button onClick={() => window.electronAPI.window.maximize()} className="hover:bg-emerald-300 px-2 py-1 cursor-pointer">
                        <i className="ri-square-line text-xl"></i>
                    </button>

                    <button onClick={() => window.electronAPI.window.close()} className="hover:bg-emerald-300 px-2 py-1 cursor-pointer">
                        <i className="ri-close-line text-xl"></i>
                    </button>
                </div>
            </div>

            {/* 👇 FIXED */}
            <div className='flex flex-1 overflow-hidden'>

                {/* Sidebar */}
                <SideMenu />

                {/* Main Content */}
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
        </div>
    );
};


export default App;