type TileProps = {
    header: string
}

const SectionHeader = ({ header }: TileProps) => {

    return (
        <>
            <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">{header}</h2>
            </div>
        </>
    )
}

export default SectionHeader;