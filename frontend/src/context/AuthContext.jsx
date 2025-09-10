// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Page refresh hone par localStorage se user restore karega
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (err) {
        console.error("Error parsing saved user:", err);
        localStorage.removeItem("user");
      }
    }
  }, []);

  // ✅ Login me userData ke sath _id aur role bhi store karenge
  const login = (userData) => {
    if (!userData || !userData._id) {
      console.error("Invalid userData passed to login:", userData);
      return;
    }

    const formattedUser = {
      _id: userData._id, // MongoDB id
      name: userData.name,
      email: userData.email,
      role: userData.role || "user", // default role
    };

    setUser(formattedUser);
    localStorage.setItem("user", JSON.stringify(formattedUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);


