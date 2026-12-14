
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

export type AppRole = "admin" | "verifikator" | "customer";

interface AuthContextType {
  session: Session | null;
  user: User | null;
  role: AppRole | null;
  isSuperAdmin: boolean;
  loading: boolean;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<AppRole | null>(null);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  // Mengambil data profil dan role pengguna
  const loadProfile = async (user: User | null) => {
    if (!user) {
      setRole(null);
      setIsSuperAdmin(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("role, is_super_admin")
        .eq("id", user.id)
        .maybeSingle();

      if (error) {
        console.error("Gagal mengambil profil:", error.message);
        setRole(null);
        setIsSuperAdmin(false);
        return;
      }

      setRole((data?.role as AppRole) ?? null);
      setIsSuperAdmin(data?.is_super_admin ?? false);
    } catch (error) {
      console.error(
        "Kesalahan saat mengambil profil:",
        error instanceof Error ? error.message : String(error)
      );

      setRole(null);
      setIsSuperAdmin(false);
    }
  };

  // Memperbarui profil pengguna
  const refreshProfile = async () => {
    await loadProfile(session?.user ?? null);
  };

  // Inisialisasi autentikasi Supabase
  useEffect(() => {
    let mounted = true;

    const initialize = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
          throw error;
        }

        if (!mounted) return;

        setSession(data.session);
        await loadProfile(data.session?.user ?? null);
      } catch (error) {
        console.error(
          "Gagal memuat sesi autentikasi:",
          error instanceof Error ? error.message : String(error)
        );

        if (mounted) {
          setSession(null);
          setRole(null);
          setIsSuperAdmin(false);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    void initialize();

    // Memantau perubahan status autentikasi
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      if (!mounted) return;

      setSession(newSession);

      if (!newSession) {
        setRole(null);
        setIsSuperAdmin(false);
        setLoading(false);
        return;
      }

      setLoading(true);

      setTimeout(() => {
        if (!mounted) return;

        void loadProfile(newSession.user).finally(() => {
          if (mounted) {
            setLoading(false);
          }
        });
      }, 0);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Logout pengguna
  const signOut = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw error;
    }

    setSession(null);
    setRole(null);
    setIsSuperAdmin(false);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        role,
        isSuperAdmin,
        loading,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Hook untuk mengakses autentikasi
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth harus digunakan di dalam AuthProvider");
  }

  return context;
}
