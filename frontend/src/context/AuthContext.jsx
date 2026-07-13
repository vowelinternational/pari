import { createContext, useContext, useEffect, useState } from "react";
import { authApi, userApi } from "../api/endpoints";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("pari_token");
    if (!token) {
      setLoading(false);
      return;
    }
    userApi
      .me()
      .then((res) => setUser(res.data))
      .catch(() => localStorage.removeItem("pari_token"))
      .finally(() => setLoading(false));
  }, []);

  async function login(email, password) {
    const res = await authApi.login({ email, password });
    localStorage.setItem("pari_token", res.data.access_token);
    const me = await userApi.me();
    setUser(me.data);
    return me.data;
  }

  async function register(full_name, email, password) {
    await authApi.register({ full_name, email, password });
    return login(email, password);
  }

  function logout() {
    localStorage.removeItem("pari_token");
    setUser(null);
  }

  function refreshUser() {
    return userApi.me().then((res) => setUser(res.data));
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
