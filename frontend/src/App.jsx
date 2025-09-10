import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import EventsList from "./pages/events/EventsList";
import CreateEvent from "./pages/events/CreateEvent";
import EventDetails from "./pages/events/EventDetails";
import MyRegistrations from "./pages/MyRegistrations";
import Profile from "./pages/Profile";
import { AuthProvider } from "./context/AuthContext";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AllEvents from "./pages/admin/AllEvents";
import PendingEvents from "./pages/admin/PendingEvents";

// Event Edit Page
import EditEvent from "./pages/events/EditEvent";

// My Events Page (👈 import karo)
import MyEvents from "./pages/events/MyEvents";

// 404 Page
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow container mx-auto px-4 py-8">
            <Routes>
              {/* Public & User Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/events" element={<EventsList />} />
              <Route path="/events/:id" element={<EventDetails />} />
              <Route path="/events/:id/edit" element={<EditEvent />} />
              <Route path="/create-event" element={<CreateEvent />} />
              <Route path="/my-registrations" element={<MyRegistrations />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/myevents" element={<MyEvents />} /> {/* 👈 FIXED ROUTE */}

              {/* Admin Routes */}
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/all-events" element={<AllEvents />} />
              <Route path="/admin/pending-events" element={<PendingEvents />} />

              {/* Catch-all */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
