// src/pages/admin/PendingEvents.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getPendingEvents, approveEvent } from "../../api/admin";
import { useAuth } from "../../context/AuthContext";

export default function PendingEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Only allow admins
    if (!user || user.role !== "admin") {
      navigate("/");
      return;
    }

    const fetchEvents = async () => {
      try {
        const data = await getPendingEvents();
        // Handle backend returning object or array
        setEvents(Array.isArray(data) ? data : data.events || []);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch pending events");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [user, navigate]);

  const handleApprove = async (eventId) => {
    try {
      await approveEvent(eventId);
      // Remove approved event from state
      setEvents((prev) => prev.filter((event) => event._id !== eventId));
    } catch (err) {
      console.error(err);
      setError("Failed to approve event");
    }
  };

  // Prevent rendering if not admin
  if (!user || user.role !== "admin") return null;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Pending Approval</h1>
        <button
          onClick={() => navigate("/admin/dashboard")}
          className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg"
        >
          Back to Dashboard
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Loading state */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : events.length > 0 ? (
        // Table with pending events
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Event
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Organizer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {events.map((event) => (
                <tr key={event._id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{event.title}</div>
                    <div className="text-sm text-gray-500 line-clamp-1">
                      {event.description}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {event.createdBy?.name || "Unknown"}
                    </div>
                    <div className="text-sm text-gray-500">
                      {event.createdBy?.email || "N/A"}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(event.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleApprove(event._id)}
                      className="text-green-600 hover:text-green-900 mr-4"
                    >
                      Approve
                    </button>
                    <button className="text-red-600 hover:text-red-900 cursor-not-allowed">
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        // Empty state
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <h3 className="text-xl mb-2">No pending events</h3>
          <p className="text-gray-600">All events have been approved</p>
        </div>
      )}
    </div>
  );
}
