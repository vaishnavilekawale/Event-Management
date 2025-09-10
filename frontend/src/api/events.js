import axios from "axios";

const API_URL = "http://localhost:5000/api";

// 🔹 Helper: normalize event data
const normalizeEvent = (event) => ({
  ...event,
  id: event._id,
  date: event.date ? new Date(event.date) : null,
  registrations: event.registrations || [],
  organizer: event.createdBy || null, // backend se createdBy aata hai
});

// ✅ Get all events
export const getEvents = async (filters = {}) => {
  const params = new URLSearchParams(filters);
  const response = await axios.get(`${API_URL}/events?${params}`);
  return response.data.map(normalizeEvent);
};

// ✅ Get single event (for details page)
export const getEventDetails = async (id) => {
  const response = await axios.get(`${API_URL}/events/${id}`);
  return normalizeEvent(response.data);
};

// ✅ Get single event (for editing) 👉 same as getEventDetails
export const getEventById = async (id) => {
  const response = await axios.get(`${API_URL}/events/${id}`);
  return normalizeEvent(response.data);
};

// ✅ Create event
export const createEvent = async (eventData) => {
  const token = localStorage.getItem("token");
  const response = await axios.post(`${API_URL}/events`, eventData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return normalizeEvent(response.data);
};

// ✅ Update event
export const updateEvent = async (id, eventData) => {
  const token = localStorage.getItem("token");
  const response = await axios.put(`${API_URL}/events/${id}`, eventData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return normalizeEvent(response.data);
};

// ✅ Delete event
export const deleteEvent = async (id) => {
  const token = localStorage.getItem("token");
  const response = await axios.delete(`${API_URL}/events/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// ✅ Register for event
export const registerForEvent = async (id) => {
  const token = localStorage.getItem("token");
  const response = await axios.post(
    `${API_URL}/events/${id}/register`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data; // backend returns Registration object
};

// ✅ Cancel registration
export const cancelRegistration = async (id) => {
  const token = localStorage.getItem("token");
  const response = await axios.post(
    `${API_URL}/events/${id}/cancel`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data; // { msg: "Cancelled" }
};

// ✅ My registrations
export const getMyRegistrations = async () => {
  const token = localStorage.getItem("token");
  const response = await axios.get(`${API_URL}/events/registrations/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data.map((reg) => ({
    ...reg,
    event: normalizeEvent(reg.event),
  }));
};
