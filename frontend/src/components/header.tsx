import { useData } from "../context/dataContext";
import { getImageURL } from "../helper";

const Header = () => {
    const { companySettings } = useData();
    return (
        <>
            {companySettings && (
                <header className="bg-white border-b border-gray-200 sticky top-0 z-30 h-[60px] md:h-[70px] xl:h-[80px]">
                    <div className="flex items-center justify-center h-full px-3 md:px-4 xl:px-6 gap-2 md:gap-4 xl:gap-5">
                        {companySettings.logo && (
                            <div className="flex items-center">
                                <img src={`${getImageURL(companySettings.logo)}?v=${Date.now()}`} alt="Company Logo" className="h-8 md:h-9 xl:h-10 w-auto object-contain" />
                            </div>
                        )}
                        <div className="font-bold text-gray-800 text-3xl whitespace-nowrap">{companySettings.name}</div>
                    </div>
                </header>
            )}
        </>
    );
};

export default Header;
