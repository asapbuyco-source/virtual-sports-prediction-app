import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

declare global {
  interface Window {
    vantageAuth: {
      signInWithGoogle: () => Promise<any>;
      signInWithEmail: (email: string, password: string) => Promise<any>;
      createAccount: (email: string, password: string) => Promise<any>;
      logout: () => Promise<void>;
      onAuthChange: (cb: (user: any) => void) => () => void;
      getAuth: () => any;
    };
  }
}

interface FirebaseUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

interface AuthContextType {
  user: FirebaseUser | null;
  login: (email: string, password: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<boolean>;
  signup: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = window.vantageAuth.onAuthChange((fbUser: any) => {
      if (fbUser) {
        setUser({
          uid: fbUser.uid,
          email: fbUser.email,
          displayName: fbUser.displayName,
          photoURL: fbUser.photoURL,
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      await window.vantageAuth.signInWithEmail(email, password);
      return true;
    } catch (err: any) {
      console.error("Login error:", err?.message);
      return false;
    }
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    try {
      await window.vantageAuth.signInWithGoogle();
      return true;
    } catch (err: any) {
      console.error("Google login error:", err?.message);
      return false;
    }
  };

  const signup = async (email: string, password: string): Promise<boolean> => {
    try {
      await window.vantageAuth.createAccount(email, password);
      return true;
    } catch (err: any) {
      console.error("Signup error:", err?.message);
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    await window.vantageAuth.logout();
  };

  return (
    <AuthContext.Provider value={{ user, login, loginWithGoogle, signup, logout, isAuthenticated: !!user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}