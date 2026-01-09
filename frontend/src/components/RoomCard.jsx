import Bed from "./Bed";

export default function RoomCard({ room }) {
  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        padding: "15px",
        width: "220px",
        background: "#f9fafb",
      }}
    >
      <h4>Room {room.roomNumber}</h4>

      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        {room.beds.map((bed) => (
          <Bed
            key={bed.bedNumber}
            bedNumber={bed.bedNumber}
            status={bed.status}
          />
        ))}
      </div>
    </div>
  );
}
