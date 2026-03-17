import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { pages } from "../constants";
import type { Page } from "../types";

const PageHeader = () => {
    const [activePage, setActivePage] = useState<Page | undefined>();
    const { pathname } = useLocation();
    
    useEffect(() => {
        const actPage = pages.find(x => x.name === pathname.replace("/", ""));
        setActivePage(actPage ?? pages[0]);
    }, [pathname]);

    return (
        <>
            <div>
                <h1 className="text-2xl font-bold text-gray-900">{activePage?.name}</h1>
                <p className="text-sm text-gray-600 mt-1">{activePage?.tagLine}</p>
            </div>
        </>
    )
}

export default PageHeader;