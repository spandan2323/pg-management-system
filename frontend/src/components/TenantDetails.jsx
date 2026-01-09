export default function TenantDetails({ tenant }) {
  if (!tenant) {
    return <p>Select a tenant to view details</p>;
  }

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        padding: "20px",
        borderRadius: "8px",
        background: "#ffffff",
      }}
    >
      <h3>{tenant.name}</h3>

      <p><strong>Phone:</strong> {tenant.phone}</p>
      <p><strong>Parent Phone:</strong> {tenant.parentPhone}</p>
      <p><strong>Address:</strong> {tenant.address}</p>
      <p><strong>Aadhaar:</strong> **** **** {tenant.aadhaar.slice(-4)}</p>
      <p><strong>College / Company:</strong> {tenant.institute}</p>

      <hr />

      <p><strong>Room:</strong> {tenant.room}</p>
      <p><strong>Bed:</strong> {tenant.bed}</p>
      <p><strong>Monthly Rent:</strong> ₹{tenant.rent}</p>
      <p><strong>Payment Status:</strong> {tenant.status}</p>
    </div>
  );
}
