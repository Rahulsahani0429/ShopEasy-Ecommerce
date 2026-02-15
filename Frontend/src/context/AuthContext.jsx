import { createContext, useContext, useEffect, useState } from "react";
import { loginUser, registerUser, getMe } from "../api/authApi";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null,
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const loadMe = async () => {
    try {
      const res = await getMe();
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
      return res;
    } catch (error) {
      logout();
      throw error; // optional: so caller can know it failed
    }
  };

  // Load user on refresh
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && !user) {
      loadMe();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const register = async (form) => {
    const res = await registerUser(form);
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res;
  };

  const login = async (form) => {
    const res = await loginUser(form);
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res;
  };

  return (
    <AuthContext.Provider value={{ user, register, login, loadMe, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
