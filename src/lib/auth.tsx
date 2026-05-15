import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

interface AuthUser {
  username: string;
  name: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  isReady: boolean;
}

const STORAGE_KEY = "ans_auth_user";
const DEMO_USER = { username: "admin", password: "admin123", name: "Administrator" };

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {}
    setIsReady(true);
  }, []);

  const login = async (username: string, password: string) => {
    await new Promise((r) => setTimeout(r, 400));
    if (
      (username === DEMO_USER.username || username === "admin@ansclimax.com") &&
      password === DEMO_USER.password
    ) {
      const u = { username: DEMO_USER.username, name: DEMO_USER.name };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
      setUser(u);
      return;
    }
    throw new Error("Invalid username or password");
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isReady }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
