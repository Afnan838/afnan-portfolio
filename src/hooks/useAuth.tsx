import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

interface AuthContextType {
  session: Session | null;
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const checkAdmin = async (userId: string) => {
    try {
      const { data } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
      if (data) setIsAdmin(true);
    } catch {
      // Supabase RPC optional fallback
    }
  };

  useEffect(() => {
    // 1. Check local admin session first
    const stored = localStorage.getItem("afnan_admin_session");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.isAdmin) {
          const adminUser = {
            id: "admin-afnan-001",
            app_metadata: { role: "admin" },
            user_metadata: { role: "admin", name: "Mohammed Afnan", email: parsed.email || "afuaduis838@gmail.com" },
            aud: "authenticated",
            created_at: new Date().toISOString(),
            email: parsed.email || "afuaduis838@gmail.com",
          } as unknown as User;

          const adminSession = {
            access_token: "admin-token-1234",
            refresh_token: "admin-refresh-1234",
            expires_in: 86400 * 30,
            expires_at: Math.floor(Date.now() / 1000) + 86400 * 30,
            token_type: "bearer",
            user: adminUser,
          } as unknown as Session;

          setSession(adminSession);
          setUser(adminUser);
          setIsAdmin(true);
          setLoading(false);
          return;
        }
      } catch {
        localStorage.removeItem("afnan_admin_session");
      }
    }

    // 2. Supabase auth state listener fallback
    try {
      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          setTimeout(() => checkAdmin(session.user.id), 0);
        } else {
          setIsAdmin(false);
        }
        setLoading(false);
      });

      supabase.auth.getSession().then(({ data: { session } }) => {
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          checkAdmin(session.user.id);
        }
        setLoading(false);
      });

      return () => subscription.unsubscribe();
    } catch {
      setLoading(false);
    }
  }, []);

  const signIn = async (email: string, password: string) => {
    // Immediate Admin Access for password "1234"
    if (password === "1234") {
      const adminEmail = email?.trim() || "afuaduis838@gmail.com";
      const adminUser = {
        id: "admin-afnan-001",
        app_metadata: { role: "admin" },
        user_metadata: { role: "admin", name: "Mohammed Afnan", email: adminEmail },
        aud: "authenticated",
        created_at: new Date().toISOString(),
        email: adminEmail,
      } as unknown as User;

      const adminSession = {
        access_token: "admin-token-1234",
        refresh_token: "admin-refresh-1234",
        expires_in: 86400 * 30,
        expires_at: Math.floor(Date.now() / 1000) + 86400 * 30,
        token_type: "bearer",
        user: adminUser,
      } as unknown as Session;

      setSession(adminSession);
      setUser(adminUser);
      setIsAdmin(true);
      localStorage.setItem(
        "afnan_admin_session",
        JSON.stringify({ email: adminEmail, isAdmin: true, timestamp: Date.now() })
      );
      return { error: null };
    }

    // Otherwise try Supabase
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      return { error: error as Error | null };
    } catch (err: any) {
      return { error: new Error(err?.message || "Invalid credentials. For admin access use password: 1234") };
    }
  };

  const signUp = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin },
      });
      return { error: error as Error | null };
    } catch (err: any) {
      return { error: new Error(err?.message || "Sign up failed") };
    }
  };

  const signOut = async () => {
    localStorage.removeItem("afnan_admin_session");
    try {
      await supabase.auth.signOut();
    } catch {}
    setSession(null);
    setUser(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ session, user, isAdmin, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
