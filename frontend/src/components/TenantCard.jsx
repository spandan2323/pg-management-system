export default function TenantCard({ tenant, onSelect }) {
  return (
    <div
      onClick={() => onSelect(tenant)}
      style={{
        border: "1px solid #e5e7eb",
        padding: "15px",
        borderRadius: "8px",
        cursor: "pointer",
        background: "#f9fafb",
      }}
    >
      <h4>{tenant.name}</h4>
      <p>Room: {tenant.room} | Bed: {tenant.bed}</p>
      <p>Status: {tenant.status}</p>
    </div>
  );
}
