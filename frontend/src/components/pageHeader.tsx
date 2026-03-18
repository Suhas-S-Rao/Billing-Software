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
                <h1 className="font-bold text-gray-900 text-lg md:text-xl xl:text-2xl 2xl:text-3xl">
                    {activePage?.name}
                </h1>
                <p className="text-gray-600 mt-1 text-xs md:text-sm xl:text-base">
                    {activePage?.tagLine}
                </p>
            </div>
        </>
    )
}

export default PageHeader;