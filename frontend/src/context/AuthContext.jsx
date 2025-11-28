import { createContext, useContext, useState, useEffect } from "react";
import { loginRequest, verifyTokenRequest, logoutRequest, registerRequest } from "../api/auth";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = async (email, password) => {
    const res = await loginRequest({ email, password });
    setUser(res.data);
  };

  const logout = async () => {
    await logoutRequest();
    setUser(null);
  };

  const register = async (username, email, password, location) => {
    const res = await registerRequest({ username, email, password, location });
    setUser(res.data);
  }

  useEffect(() => {
  const checkLogin = async () => {
    try {
      const res = await verifyTokenRequest();
      const userData = { ...res.data, _id: res.data.id || res.data._id };
      setUser(userData);
    } catch {
      setUser(null);
    }
    setLoading(false);
  };
  checkLogin();
}, []);


  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
}