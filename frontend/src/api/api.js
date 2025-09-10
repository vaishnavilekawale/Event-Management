import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // apne backend ka base URL daalo
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔑 Token automatically headers me add karne ke liye
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* ===========================
   📌 USER APIs
   =========================== */

// Event register
export const registerForEvent = async (id) => {
  const response = await api.post(`/events/${id}/register`);
  return response.data;
};

// Cancel registration
export const cancelRegistration = async (id) => {
  const response = await api.post(`/events/${id}/cancel`);
  return response.data;
};

// See my registrations
export const getMyRegistrations = async () => {
  const response = await api.get("/events/registrations/me");
  return response.data;
};

/* ===========================
   📌 ADMIN APIs
   =========================== */

// Pending events
export const getPendingEvents = async () => {
  const response = await api.get("/admin/pending");
  return response.data;
};

// Approve event
export const approveEvent = async (id) => {
  const response = await api.post(`/admin/approve/${id}`);
  return response.data;
};

// All events
export const getAllEvents = async () => {
  const response = await api.get("/admin/all");
  return response.data;
};

// Delete event (admin/owner)
export const deleteEvent = async (id) => {
  const response = await api.delete(`/events/${id}`);
  return response.data;
};

export default api;


