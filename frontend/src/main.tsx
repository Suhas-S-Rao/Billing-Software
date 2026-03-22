import { createRoot } from 'react-dom/client'
import { HashRouter } from "react-router-dom";
import App from './App.tsx'
import './index.css'
import './utils/chartConfig';
import { DataProvider } from './context/dataContext.tsx';

createRoot(document.getElementById('root')!).render(
    <DataProvider>
        <HashRouter>
            <App />
        </HashRouter>
    </DataProvider>
)
