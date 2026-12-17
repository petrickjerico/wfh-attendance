import type { ReactNode } from "react";
import { createContext, useContext } from "react";
import type { User } from "../../shared/types/user";
import { type Permission, hasPermission } from "../auth/permissions";

interface AuthContextType {
  user: User | null;
  can: (permission: Permission) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({
  user,
  children,
}: {
  user: User | null;
  children: ReactNode;
}) => {
  const can = (permission: Permission) =>
    hasPermission(user?.role ?? "", permission);

  return (
    <AuthContext.Provider value={{ user, can }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
