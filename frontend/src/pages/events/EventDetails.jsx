import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEventDetails, deleteEvent } from "../../api/events";
import { useAuth } from "../../context/AuthContext";

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const data = await getEventDetails(id);
        setEvent(data);
      } catch (err) {
        console.error("Failed to fetch event:", err);
        alert("Failed to fetch event: " + (err.response?.data?.msg || err.message));
      }
    };
    fetchEvent();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      await deleteEvent(id);
      alert("✅ Event deleted successfully");
      navigate("/events");
    } catch (err) {
      console.error("Delete Error:", err);
      alert("Failed to delete: " + (err.response?.data?.msg || err.message));
    }
  };

  const handleEdit = () => {
    navigate(`/events/${id}/edit`);
  };

  if (!event) return <p className="text-center mt-10">Loading...</p>;

  // ✅ User check: only event creator OR admin can edit/delete
  const isOwnerOrAdmin =
    user &&
    (user.role === "admin" ||
      user._id?.toString() === event.createdBy?._id?.toString());

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-6 mt-6">
      <h2 className="text-2xl font-bold mb-2">{event.title}</h2>
      <p className="text-gray-600 mb-4">{event.description}</p>

      <p className="mb-2">📅 {new Date(event.date).toLocaleDateString()}</p>
      <p className="mb-2">📍 {event.location}</p>
      <p className="mb-2">
        👥 {event.registrations?.length || 0}/{event.capacity}
      </p>
      <p className="mb-4">
        🧑‍💼 {event.createdBy?.name || "Unknown Organizer"}
      </p>

      {/* 🔹 Show Update/Delete buttons only if creator or admin */}
      {isOwnerOrAdmin && (
        <div className="flex gap-3 mt-4">
          <button
            onClick={handleEdit}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
          >
            Update
          </button>
          <button
            onClick={handleDelete}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
