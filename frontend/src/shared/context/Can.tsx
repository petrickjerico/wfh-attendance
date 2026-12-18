import { useAuth } from "./AuthContext";

export default function Can({
  allowed,
  children,
}: {
  allowed: boolean;
  children: React.ReactNode;
}) {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  if (!allowed) {
    return null;
  }

  return <>{children}</>;
}
