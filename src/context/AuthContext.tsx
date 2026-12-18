import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { IUser } from "../types";
import { authService } from "../modules/auth/authService";

interface AuthContextType {
  user: IUser | null;
  isLoading: boolean;
  sessionMessage: string | null;
  clearSessionMessage: () => void;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<IUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [sessionMessage, setSessionMessage] = useState<string | null>(null);

  const clearSessionMessage = useCallback(() => setSessionMessage(null), []);

  const refreshUser = useCallback(async () => {
    try {
      const userData = await authService.getMe();
      setUser(userData);
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  useEffect(() => {
    const handleExpired = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      setUser(null);
      setSessionMessage(
        customEvent.detail || "Tu sesión ha expirado. Volvé a iniciar sesión."
      );
    };

    window.addEventListener("auth:expired", handleExpired);
    return () => window.removeEventListener("auth:expired", handleExpired);
  }, []);

  const login = async () => {
    setSessionMessage(null);
    setIsLoading(true);
    await refreshUser();
  };

  const logout = async () => {
    setSessionMessage(null);
    try {
      await authService.logout();
    } catch {
      // Si el token ya venció igual limpiamos el estado local
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        sessionMessage,
        clearSessionMessage,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
