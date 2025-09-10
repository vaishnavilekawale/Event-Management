import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // apne backend ka URL
  withCredentials: true, // optional agar cookies use karte ho
});

export default api;
