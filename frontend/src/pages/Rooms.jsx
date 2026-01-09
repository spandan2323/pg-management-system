import RoomCard from "../components/RoomCard";

export default function Rooms() {
  const rooms = [
    {
      roomNumber: "101",
      beds: [
        { bedNumber: 1, status: "OCCUPIED" },
        { bedNumber: 2, status: "OCCUPIED" },
        { bedNumber: 3, status: "AVAILABLE" },
        { bedNumber: 4, status: "AVAILABLE" },
      ],
    },
    {
      roomNumber: "102",
      beds: [
        { bedNumber: 1, status: "OCCUPIED" },
        { bedNumber: 2, status: "AVAILABLE" },
      ],
    },
    {
      roomNumber: "103",
      beds: [
        { bedNumber: 1, status: "AVAILABLE" },
        { bedNumber: 2, status: "AVAILABLE" },
        { bedNumber: 3, status: "OCCUPIED" },
      ],
    },
  ];

  return (
    <div>
      <h2>Rooms & Beds Availability</h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px",
        }}
      >
        {rooms.map((room) => (
          <RoomCard key={room.roomNumber} room={room} />
        ))}
      </div>

      <div style={{ marginTop: "20px" }}>
        <p>
          <span style={{ color: "#10b981" }}>■</span> Available &nbsp;&nbsp;
          <span style={{ color: "#ef4444" }}>■</span> Occupied
        </p>
      </div>
    </div>
  );
}
