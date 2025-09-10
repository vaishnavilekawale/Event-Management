// src/pages/MyRegistrations.jsx
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getMyRegistrations, cancelRegistration } from "../api/events";
import { useAuth } from "../context/AuthContext";

export default function MyRegistrations() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchRegistrations = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getMyRegistrations();
        setRegistrations(data || []);
      } catch (err) {
        console.error("Error fetching registrations:", err);
        setError("Failed to load your registered events. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchRegistrations();
  }, [user, navigate]);

  const handleCancel = async (eventId) => {
    try {
      await cancelRegistration(eventId);
      setRegistrations((prev) =>
        prev.map((reg) =>
          reg.event && reg.event._id === eventId
            ? { ...reg, status: "cancelled" }
            : reg
        )
      );
      alert("✅ Registration cancelled successfully");
    } catch (err) {
      alert("Failed to cancel: " + (err.response?.data?.msg || err.message));
    }
  };

  if (!user) return null;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">My Registrations</h1>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : error ? (
        <div className="bg-red-100 text-red-700 p-6 rounded-lg text-center">
          {error}
        </div>
      ) : registrations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {registrations.map((reg) =>
            reg.event ? (
              <div
                key={reg._id}
                className="bg-white p-6 rounded-lg shadow-md relative"
              >
                {/* Title + status */}
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold">{reg.event.title}</h3>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      reg.status === "registered"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {reg.status}
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-600 mb-4">{reg.event.description}</p>

                {/* Event details */}
                <div className="space-y-2 text-sm text-gray-500 mb-4">
                  <div>
                    📅 {new Date(reg.event.date).toLocaleDateString()} • {reg.event.time}
                  </div>
                  <div>📍 {reg.event.location}</div>
                  <div>
                    👥 {reg.event.registrations?.length || 0}/{reg.event.capacity} attendees
                  </div>
                  <div>🧑‍💼 {reg.event.organizer?.name || "Unknown Organizer"}</div>
                </div>

                {/* Buttons */}
                <div className="flex justify-between items-center">
                  <Link
                    to={`/events/${reg.event._id}`}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    View details
                  </Link>

                  {reg.status === "registered" && (
                    <button
                      onClick={() => handleCancel(reg.event._id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ) : null
          )}
        </div>
      ) : (
        <div className="bg-gray-100 p-8 rounded-lg text-center">
          <h3 className="text-xl mb-2">No registered events</h3>
          <p className="text-gray-600 mb-4">
            You haven't registered for any events yet
          </p>
          <button
            onClick={() => navigate("/events")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            Browse Events
          </button>
        </div>
      )}
    </div>
  );
}
