import { useState } from "react";
import { addTenant } from "../services/api";

function AddTenant({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    parentPhone: "",
    address: "",
    aadhaar: "",
    college: "",
    roomNumber: "",
    rent: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTenant(formData).then(() => {
      alert("Tenant added successfully");
      onSuccess();
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "12px",
      }}
    >
      {Object.keys(formData).map((key) => (
        <input
          key={key}
          name={key}
          placeholder={key.replace(/([A-Z])/g, " $1")}
          onChange={handleChange}
          style={inputStyle}
        />
      ))}

      <button
        type="submit"
        style={{
          gridColumn: "span 4",
          background: "#2563eb",
          color: "#fff",
          padding: "10px",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        Add Tenant
      </button>
    </form>
  );
}

const inputStyle = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
};

export default AddTenant;
