import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080",
});

// attach JWT token automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* ================= AUTH ================= */

// LOGIN
export const login = (credentials) => {
  return API.post("/api/auth/login", credentials);
};

/* ================= TENANTS ================= */

export const getTenants = () => {
  return API.get("/api/tenants");
};

export const addTenant = (tenant) => {
  return API.post("/api/tenants", tenant);
};

export const updateTenant = (id, tenant) => {
  return API.put(`/api/tenants/${id}`, tenant);
};

export const deleteTenant = (id) => {
  return API.delete(`/api/tenants/${id}`);
};

/* ================= DASHBOARD ================= */

export const getDashboardStats = () => {
  return API.get("/api/dashboard/stats");
};

export default API;
