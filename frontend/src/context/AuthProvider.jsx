import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const API = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const getUser = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${API}/api/auth/profile`, {withCredentials: true});
      setUser(data.user);
    } catch (error) {
      setUser(null);
      if (error.response?.status !== 401) {
      toast.error(error.response?.data?.message);
    }
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await axios.post(`${API}/api/auth/logout`,
        {},{ withCredentials: true });
      setUser(null);
      navigate("/login");
    } catch (error) {
       toast.error(error.response?.data?.message)
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  const value = {
    API,
    user,
    setUser,
    loading,
    setLoading,
    getUser,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

