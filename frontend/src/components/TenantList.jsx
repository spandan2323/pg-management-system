import { useEffect, useState } from "react";
import { getTenants, deleteTenant } from "../services/api";
import AddTenant from "./AddTenant";

function TenantList() {
  const [tenants, setTenants] = useState([]);

  const loadTenants = () => {
    getTenants()
      .then((res) => setTenants(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadTenants();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Delete this tenant?")) {
      deleteTenant(id).then(loadTenants);
    }
  };

  return (
    <div>
      {/* Add Tenant Card */}
      <div
        style={{
          background: "#ffffff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          marginBottom: "30px",
        }}
      >
        <h3 style={{ marginBottom: "15px" }}>Add Tenant</h3>
        <AddTenant onSuccess={loadTenants} />
      </div>

      {/* Tenant Table */}
      <div
        style={{
          background: "#ffffff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <h3 style={{ marginBottom: "15px" }}>Tenant List</h3>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f1f5f9" }}>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Room</th>
              <th style={thStyle}>Rent</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tenants.map((t) => (
              <tr key={t.id}>
                <td style={tdStyle}>{t.name}</td>
                <td style={tdStyle}>{t.roomNumber}</td>
                <td style={tdStyle}>₹{t.rent}</td>
                <td style={tdStyle}>
                  <button
                    onClick={() => handleDelete(t.id)}
                    style={deleteBtn}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const thStyle = {
  textAlign: "left",
  padding: "12px",
  fontWeight: "600",
  color: "#475569",
};

const tdStyle = {
  padding: "12px",
  borderTop: "1px solid #e5e7eb",
};

const deleteBtn = {
  background: "#ef4444",
  color: "#fff",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer",
};

export default TenantList;
