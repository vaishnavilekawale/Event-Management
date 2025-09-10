import { useState } from "react";
import { Link } from "react-router-dom";
import { registerForEvent, cancelRegistration } from "../api/events";

export default function EventCard({
  event,
  initialStatus = "none", // 🔹 "registered" | "cancelled" | "none"
  onCancelSuccess,
}) {
  const [status, setStatus] = useState(initialStatus);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    try {
      setLoading(true);
      await registerForEvent(event._id); // 🔹 backend _id use karta hai
      setStatus("registered");
      alert("✅ Registered successfully");
    } catch (err) {
      alert("Failed to register: " + (err.response?.data?.msg || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    try {
      setLoading(true);
      await cancelRegistration(event._id);
      setStatus("cancelled");

      if (onCancelSuccess) {
        onCancelSuccess(event._id);
      } else {
        alert("✅ Registration cancelled successfully");
      }
    } catch (err) {
      alert("Failed to cancel: " + (err.response?.data?.msg || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        {/* Title + Status */}
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-800">{event.title}</h3>
          {!event.approved && (
            <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
              Pending Approval
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-4">{event.description}</p>

        {/* Details */}
        <div className="space-y-2 text-sm text-gray-500 mb-5">
          <div className="flex items-center">
            <span className="mr-2">📅</span>
            {new Date(event.date).toLocaleDateString()} • {event.time}
          </div>
          <div className="flex items-center">
            <span className="mr-2">📍</span>
            {event.location}
          </div>
          <div className="flex items-center">
            <span className="mr-2">👥</span>
            {event.registrations?.length || 0}/{event.capacity} attendees
          </div>
          <div className="flex items-center">
            <span className="mr-2">🧑‍💼</span>
            {event.createdBy?.name || "Unknown Organizer"}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center">
          <Link
            to={`/events/${event._id}`}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            View details
          </Link>

          {event.approved && (
            <>
              {status === "registered" ? (
                <button
                  onClick={handleCancel}
                  disabled={loading}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                >
                  {loading ? "Cancelling..." : "Cancel"}
                </button>
              ) : (
                <button
                  onClick={handleRegister}
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                >
                  {loading ? "Registering..." : "Register"}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
