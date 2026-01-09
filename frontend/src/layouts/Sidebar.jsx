import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const linkStyle = ({ isActive }) => ({
    display: "block",
    padding: "10px 12px",
    marginBottom: "8px",
    color: "white",
    textDecoration: "none",
    borderRadius: "6px",
    background: isActive ? "#1e40af" : "transparent",
  });

  return (
    <div
      style={{
        width: "220px",
        background: "#0b1a33",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>PG Admin</h2>

      <NavLink to="/dashboard" style={linkStyle}>
        Dashboard
      </NavLink>

      <NavLink to="/tenants" style={linkStyle}>
        Tenants
      </NavLink>

      <NavLink to="/rooms" style={linkStyle}>
        Rooms
      </NavLink>

      <NavLink to="/payments" style={linkStyle}>
        Payments
      </NavLink>

      <div style={{ marginTop: "auto" }}>
        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: "10px",
            background: "#dc2626",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
