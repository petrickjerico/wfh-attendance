import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useState } from "react";

export interface AuthUser {
  email: string;
  username: string;
  role: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  login: (identifier: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const LOCAL_STORAGE_KEY = "wfh_attendance_auth_user";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const localAuth = getLocalAuth();
    if (localAuth) {
      setUser(localAuth);
    }
  }, []);

  const login = async (identifier: string, password: string) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: identifier,
          email: identifier,
          password,
        }),
      });
      if (!res.ok) {
        throw new Error("Login failed");
      }
      console.log("Login successful:", await res.clone().json());
      const data: { email: string; username: string; role: string } =
        await res.json();
      setUser(data);
      setLocalAuth(data);
    } catch (error) {
      console.error(error);
    }
    setIsLoading(false);
  };

  const logout = async () => {
    setIsLoading(true);
    setUser(null);
    clearLocalAuth();
    setIsLoading(false);
  };

  const getLocalAuth = (): AuthUser | null => {
    const storedUser = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!storedUser) {
      return null;
    }
    try {
      return JSON.parse(storedUser);
    } catch (error) {
      console.error("Failed to parse stored user:", error);
      return null;
    }
  };

  const setLocalAuth = (user: AuthUser | null) => {
    if (user) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  };

  const clearLocalAuth = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  const isAuthenticated = !!user || getLocalAuth() !== null;

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
        isAuthenticated,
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
