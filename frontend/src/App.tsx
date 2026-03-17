import { Route, Routes } from 'react-router-dom';
import './App.css'
import Header from './components/header';
import SideMenu from './components/sideMenu'
import Dashboard from './pages/dashboard';
import PageHeader from './components/pageHeader';
import Clients from './pages/clients';
import Services from './pages/services';
import Invoices from './pages/invoices';
import Settings from './pages/settings';
import Reports from './pages/reports';
import Support from './pages/support';

const App = () => {
    return (
        <>
            <div className="flex flex-row min-h-screen bg-gray-50">
                <SideMenu />
                <div className="w-full felx-1">
                    <Header />
                    <main className="p-6">
                        <div className="space-y-6">
                            <PageHeader />
                            <Routes>
                                <Route path='/' element={<Dashboard />} />
                                <Route path='/Dashboard' element={<Dashboard />} />
                                <Route path='/Clients' element={<Clients />} />
                                <Route path='/Services' element={<Services />} />
                                <Route path='/Invoices' element={<Invoices />} />
                                <Route path='/Settings' element={<Settings />} />
                                <Route path='/Reports' element={<Reports />} />
                                <Route path='/Support' element={<Support />} />
                            </Routes>
                        </div>
                    </main>
                </div>
            </div>
        </>
    )
}

export default App;
