const Loader = () => {
    return (
        <div className="relative flex-col items-center flex justify-center gap-10 h-full">
            <img alt="Logo" id="loader-logo" className="object-contain w-[15rem]" src="./Deyaka Favicon.svg" />
            <img alt="Logo Header" id="loader-logo-header" className="object-contain animate-pulse w-[15rem]" src="./Deyaka Name Logo.svg" />
            <div className="absolute bottom-[10rem] text-white text-3xl font-mono">Loading...</div>
        </div>
    );
};

export default Loader;
