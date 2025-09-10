import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold mb-6">Welcome to EventHub</h1>
      <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
        Discover and create amazing events in your area. Join our community of event enthusiasts!
      </p>
      
      <div className="flex justify-center gap-4">
        {user ? (
          <>
            <button
              onClick={() => navigate('/events')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg"
            >
              Browse Events
            </button>
            <button
              onClick={() => navigate('/create-event')}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg text-lg"
            >
              Create Event
            </button>
            {/* 👇 Admin Dashboard button only for admin */}
            {user.role === "admin" && (
              <button
                onClick={() => navigate('/admin/dashboard')}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg text-lg"
              >
                Admin Dashboard
              </button>
            )}
          </>
        ) : (
          <>
            <button
              onClick={() => navigate('/login')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/register')}
              className="bg-gray-800 hover:bg-gray-900 text-white px-8 py-3 rounded-lg text-lg"
            >
              Register
            </button>
          </>
        )}
      </div>
    </div>
  )
}

