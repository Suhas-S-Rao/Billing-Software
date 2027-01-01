import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { pages } from "../constants";
import logo from "./../../../assets/Deyaka Logo.svg";
const SideMenu = () => {
    const [activePage, setActivePage] = useState<string>("Dashboard");
    const { pathname } = useLocation();

    useEffect(() => {
        setActivePage(pathname.replace("/", ""));
    }, [pathname]);

    return (
        <>
            <aside className="sticky top-0 left-0 min-h-screen bg-white border-r border-gray-200 z-50">
                <div className="flex items-center justify-center p-[12px] border-b border-gray-200 h-[60px] md:h-[70px] xl:h-[80px]">
                    <img alt="Logo" className="h-full object-contain" src={logo} />
                </div>
                <nav className="p-4 space-y-1">
                    {pages.map((page) => {
                        return (
                            <Link key={page.name} to={`/${page.name}`} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors whitespace-nowrap ${activePage === page.name || (activePage === "" && page.name === "Dashboard") ? "bg-emerald-400 text-white" : "text-gray-700 hover:bg-emerald-50"}`}>
                                <i className={`${page.icon} text-xl`}></i>
                                <span className="text-sm font-semibold">{page.name}</span>
                            </Link>
                        );
                    })}
                </nav>
            </aside>
        </>
    );
};

export default SideMenu;
