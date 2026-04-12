type TileProps = {
    header: string;
    subHeader?: string;
};

const SectionHeader = ({ header, subHeader }: TileProps) => {
    return (
        <>
            <div className="flex items-center justify-between p-4 md:p-5 xl:p-6 border-b border-gray-200">
                <h2 className="font-bold text-gray-900 text-base md:text-lg xl:text-2xl">{header}</h2>
                {subHeader && <span className="text-sm">Sorted by highest pending</span>}
            </div>
        </>
    );
};

export default SectionHeader;
