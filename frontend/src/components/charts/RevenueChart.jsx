import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", revenue: 250000 },
  { month: "Feb", revenue: 280000 },
  { month: "Mar", revenue: 300000 },
  { month: "Apr", revenue: 320000 },
];

export default function RevenueChart() {
  return (
    <>
      <h4 style={{ marginBottom: "10px" }}>Monthly Revenue</h4>

      <div style={{ width: "100%", height: "300px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar
              dataKey="revenue"
              fill="#3b82f6"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}
