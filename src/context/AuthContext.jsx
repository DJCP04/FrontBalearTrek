import { createContext, useContext, useEffect, useState } from "react";
import {
  login as apiLogin,
  register as apiRegister,
  logout as apiLogout,
  getUser,
} from "../api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      localStorage.removeItem("user");
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const currentUser = await getUser();
        const normalizedUser = {
          ...currentUser,
          is_admin: Number(currentUser?.rol_id ?? currentUser?.role_id) === 1,
        };
        setUser(normalizedUser);
        localStorage.setItem("user", JSON.stringify(normalizedUser));
      } catch (error) {
        const status = error?.response?.status;

        if (status === 401 || status === 403) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setUser(null);
        }
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    const data = await apiLogin(email, password);
    const token = data?.access_token || data?.token;
    const currentUser = data?.user;

    if (!token || !currentUser) {
      throw new Error("Respuesta de login inválida");
    }

    const normalizedUser = {
      ...currentUser,
      is_admin:
        data?.is_admin ??
        Number(currentUser?.rol_id ?? currentUser?.role_id) === 1,
    };

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(normalizedUser));
    setUser(normalizedUser);

    return normalizedUser;
  };

  const register = async (payload) => {
    const data = await apiRegister(payload);
    const token = data?.access_token || data?.token;
    const currentUser = data?.user;

    if (!token || !currentUser) {
      throw new Error("Respuesta de registro inválida");
    }

    const normalizedUser = {
      ...currentUser,
      is_admin: Number(currentUser?.rol_id ?? currentUser?.role_id) === 1,
    };

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(normalizedUser));
    setUser(normalizedUser);

    return normalizedUser;
  };

  const logout = async () => {
    await apiLogout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        isAdmin: Boolean(
          user?.is_admin ?? Number(user?.rol_id ?? user?.role_id) === 1,
        ),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;
