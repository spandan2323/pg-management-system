export default function StatCard({ title, value }) {
  return (
    <div
      style={{
        background: "#f9fafb",
        borderRadius: "8px",
        padding: "20px",
        minWidth: "200px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
      }}
    >
      <h4 style={{ margin: 0, color: "#6b7280" }}>{title}</h4>
      <h2 style={{ marginTop: "10px" }}>{value}</h2>
    </div>
  );
}
