import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <nav className="bg-blue-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">EventHub</Link>
        
        <div className="flex space-x-4">
          {user ? (
            <>
              <Link to="/create-event" className="hover:bg-blue-700 px-4 py-2 rounded-lg">
                Create Event
              </Link>
              <Link to="/my-registrations" className="hover:bg-blue-700 px-4 py-2 rounded-lg">
                My Events
              </Link>
              <Link to="/profile" className="hover:bg-blue-700 px-4 py-2 rounded-lg">
                My Profile
              </Link>
              <button 
                onClick={() => {
                  logout()
                  navigate('/login')
                }}
                className="hover:bg-blue-700 px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:bg-blue-700 px-4 py-2 rounded-lg">
                Login
              </Link>
              <Link to="/register" className="hover:bg-blue-700 px-4 py-2 rounded-lg">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
