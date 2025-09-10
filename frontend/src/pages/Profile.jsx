import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto mt-16">
      <div className="bg-white rounded-2xl shadow-xl p-10 border border-gray-100">
        {/* Avatar */}
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-3xl font-bold shadow-md">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <h1 className="mt-4 text-2xl font-semibold text-gray-800">
            {user.name}
          </h1>
          <p className="text-gray-500">{user.email}</p>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-gray-200" />

        {/* Details */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-500 font-medium">Full Name</span>
            <span className="text-gray-800">{user.name}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-500 font-medium">Email</span>
            <span className="text-gray-800">{user.email}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-500 font-medium">Role</span>
            <span
              className={`px-3 py-1 text-sm rounded-full font-medium ${
                user.role === "admin"
                  ? "bg-blue-100 text-blue-800"
                  : "bg-green-100 text-green-800"
              }`}
            >
              {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
