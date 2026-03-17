import { useData } from "../context/dataContext";

const Header = () => {
    const { companySettings } = useData()
    return (
        <>
            <header className="bg-white border-b border-gray-200 sticky top-0 z-30 h-[80px]">
                <div className="flex items-center justify-center h-full px-4 gap-5">
                    <div className="flex items-center">
                        <img
                            src={`${companySettings.logo}?v=${Date.now()}`}
                            alt="Company Logo"
                            className="h-10 w-auto"
                        />
                    </div>
                    <div className="text-xl font-bold text-gray-800">
                        {companySettings.name}
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header;