// src/api/admin.js
import axios from 'axios'

const API_URL = 'http://localhost:5000/api/admin' // Backend base URL

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
})

// ✅ Attach token automatically to each request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// 📌 Get all pending events
export const getPendingEvents = async () => {
  try {
    const response = await api.get('/pending')
    // Backend might return { events: [...] } or an array directly
    return Array.isArray(response.data) ? response.data : response.data.events || []
  } catch (error) {
    console.error('Error fetching pending events:', error)
    throw error
  }
}

// 📌 Approve event by ID
export const approveEvent = async (id) => {
  try {
    const response = await api.post(`/approve/${id}`)
    return response.data
  } catch (error) {
    console.error(`Error approving event ${id}:`, error)
    throw error
  }
}

// 📌 Get all events (approved + pending)
export const getAllEvents = async () => {
  try {
    const response = await api.get('/all')
    return Array.isArray(response.data) ? response.data : response.data.events || []
  } catch (error) {
    console.error('Error fetching all events:', error)
    throw error
  }
}

// 📌 Delete event by ID
export const deleteEvent = async (id) => {
  try {
    const response = await api.delete(`/events/${id}`)
    return response.data
  } catch (error) {
    console.error(`Error deleting event ${id}:`, error)
    throw error
  }
}




