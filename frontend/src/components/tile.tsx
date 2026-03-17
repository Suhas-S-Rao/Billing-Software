import type { Tile as TileType } from "../types";
type TileProps = {
    tileData: TileType
}

const Tile = ({ tileData }: TileProps) => {
    const { title, value, icon, color } = tileData

    return (
        <>
            <div className="bg-white rounded-lg p-6 border border-gray-200">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-600 mb-1">{title}</p>
                        <p className="text-2xl font-bold text-gray-900">{value}</p>
                    </div>
                    <div className={`bg-${color}-100 text-${color}-500 w-12 h-12 rounded-lg flex items-center justify-center`}>
                        <i className={`${icon} text-2xl`}></i>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Tile;