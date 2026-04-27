// Auth Context — centralized authentication state

import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("ncm-user");
    return saved ? JSON.parse(saved) : null;
  });

  const isAuthenticated = !!token;

  const login = (tokenValue, userData) => {
    localStorage.setItem("token", tokenValue);
    if (userData) {
      localStorage.setItem("ncm-user", JSON.stringify(userData));
      setUser(userData);
    }
    setToken(tokenValue);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("ncm-user");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
