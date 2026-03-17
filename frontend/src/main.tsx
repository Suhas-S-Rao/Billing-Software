import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'
import './utils/chartConfig';
import { DataProvider } from './context/DataContext.tsx';

createRoot(document.getElementById('root')!).render(
    <DataProvider>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </DataProvider>
)
