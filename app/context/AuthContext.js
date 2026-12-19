
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = sessionStorage.getItem("notenest-user");

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        sessionStorage.removeItem("notenest-user");
      }
    }

    setLoading(false);
  }, []);

  function login(userData) {
    sessionStorage.setItem(
      "notenest-user",
      JSON.stringify(userData)
    );

    setUser(userData);
  }

  function logout() {
    sessionStorage.removeItem("notenest-user");
    sessionStorage.removeItem("isLoggedIn");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, login, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
