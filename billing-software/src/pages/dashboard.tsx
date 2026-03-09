import RecentActivity from "../components/recentActivity";
import Tile from "../components/tile";
import { dashboardData } from "../constants";

const Dashboard = () => {
    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {dashboardData.tiles.map(tile => {
                    return (
                        <Tile tileData={tile} />
                    )
                })}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RecentActivity recentActivityData={{ title: "Recent Invoices", placeholder: "No invoices yet", data: [] }} />
                <RecentActivity recentActivityData={{ title: "Recent Payments", placeholder: "No payments yet", data: [] }} />
            </div>
        </>
    )
}

export default Dashboard;
