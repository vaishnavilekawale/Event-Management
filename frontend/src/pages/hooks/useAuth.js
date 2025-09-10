import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../../api/auth';

export const useAuth = () => {
  const context = useContext(AuthContext);
  const navigate = useNavigate();

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  const { user, loading, login: contextLogin, logout } = context;

  const login = async (email, password) => {
    try {
      const { token, user } = await loginUser(email, password);
      contextLogin(token, user);
      navigate('/events');
    } catch (error) {
      throw error;
    }
  };

  const register = async (name, email, password) => {
    try {
      const { token, user } = await registerUser(name, email, password);
      contextLogin(token, user);
      navigate('/events');
    } catch (error) {
      throw error;
    }
  };

  return {
    user,
    loading,
    login,
    register,
    logout
  };
};