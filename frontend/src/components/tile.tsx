import type { Tile as TileType } from "../types";

type TileProps = {
    tileData: TileType
}

const Tile = ({ tileData }: TileProps) => {
    const { title, value, icon, color } = tileData
    return (
        <>
            <div className="bg-white rounded-lg p-3 md:p-4 xl:p-6 border border-gray-200">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-xs md:text-sm text-gray-600 mb-1">
                            {title}
                        </p>
                        <p className="font-bold text-gray-900 text-lg md:text-xl xl:text-2xl 2xl:text-3xl">
                            {value}
                        </p>
                    </div>
                    <div className={`bg-${color}-100 text-${color}-500 w-8 h-8 md:w-10 md:h-10 xl:w-12 xl:h-12 rounded-lg flex items-center justify-center`}>
                        <i className={`${icon} text-base md:text-xl xl:text-2xl`}></i>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Tile;