import RecentActivity from "../components/recentActivity";
import Tile from "../components/tile";
import { dashboardData } from "../constants";

const Dashboard = () => {
    return (
        <div className="space-y-4 md:space-y-5 xl:space-y-6">

            {/* Tiles */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4 xl:gap-5">
                {dashboardData.tiles.map(tile => (
                    <Tile tileData={tile} key={tile.title} />
                ))}
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5 xl:gap-6">
                <RecentActivity
                    recentActivityData={{
                        title: "Recent Invoices",
                        placeholder: "No invoices yet",
                        data: []
                    }}
                />
                <RecentActivity
                    recentActivityData={{
                        title: "Recent Payments",
                        placeholder: "No payments yet",
                        data: []
                    }}
                />
            </div>

        </div>
    );
};

export default Dashboard;