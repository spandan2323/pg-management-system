export default function Bed({ bedNumber, status }) {
  const color = status === "AVAILABLE" ? "#10b981" : "#ef4444";

  return (
    <div
      style={{
        width: "40px",
        height: "40px",
        backgroundColor: color,
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "6px",
        fontSize: "12px",
        cursor: "pointer",
      }}
      title={status}
    >
      {bedNumber}
    </div>
  );
}
