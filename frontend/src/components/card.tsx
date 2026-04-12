type CardProps = {
    title: string;
    value: string | number;
    subtitle: string;
    icon: string;
    colorClass: string;
};

const Card = ({ title, value, subtitle, icon, colorClass }: CardProps) => {
    return (
        <div className="relative overflow-hidden rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 shadow-md shadow-emerald-200 hover:shadow-xl hover:scale-[1.02]">
            <div className="flex items-start justify-between mb-4">
                <div className={`${colorClass} w-14 h-14 rounded-xl flex items-center justify-center shadow-lg`}>
                    <i className={`${icon} text-2xl`}></i>
                </div>
            </div>
            <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-600 uppercase tracking-wide">{title}</h3>
                <p className="text-3xl font-bold text-gray-900">{value}</p>
                <p className="text-sm text-gray-500 mt-2">{subtitle} </p>
            </div>
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-blue-500 opacity-5 rounded-full blur-2xl"></div>
        </div>
    );
};

export default Card;
