import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import RevenueChart from "../components/charts/RevenueChart";
import { getDashboardStats } from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalTenants: 0,
    occupiedBeds: 0,
    availableBeds: 0,
    monthlyRevenue: 0,
  });

  useEffect(() => {
    getDashboardStats()
      .then((res) => setStats(res.data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2>Dashboard Overview</h2>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <StatCard title="Total Tenants" value={stats.totalTenants} />
        <StatCard title="Occupied Beds" value={stats.occupiedBeds} />
        <StatCard title="Available Beds" value={stats.availableBeds} />
        <StatCard title="Monthly Revenue" value={`₹${stats.monthlyRevenue}`} />
      </div>

      <div style={{ marginTop: "40px" }}>
        <RevenueChart />
      </div>
    </div>
  );
}
