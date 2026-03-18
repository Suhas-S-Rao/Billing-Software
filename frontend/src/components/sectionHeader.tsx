type TileProps = {
    header: string
}

const SectionHeader = ({ header }: TileProps) => {
    return (
        <>
            <div className="p-4 md:p-5 xl:p-6 border-b border-gray-200">
                <h2 className="font-semibold text-gray-900 text-base md:text-lg xl:text-xl">
                    {header}
                </h2>
            </div>
        </>
    )
}

export default SectionHeader;