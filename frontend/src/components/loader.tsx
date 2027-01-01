import nameLogo from "./../../../assets/Deyaka Name Logo.svg";
import favicon from "./../../../assets/Deyaka Favicon.svg";
const Loader = () => {
    return (
        <div className="relative flex-col items-center flex justify-center gap-10 h-full">
            <img alt="Logo" id="loader-logo" className="object-contain w-[15rem]" src={favicon} />
            <img alt="Logo Header" id="loader-logo-header" className="object-contain animate-pulse w-[15rem]" src={nameLogo} />
            <div className="absolute bottom-[10rem] text-white text-3xl font-mono">Loading...</div>
        </div>
    );
};

export default Loader;
