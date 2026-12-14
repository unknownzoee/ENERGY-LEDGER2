
import { useEffect, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useAuth, type AppRole } from "@/lib/auth/AuthProvider";

interface ProtectedRouteProps {
  allowedRoles: AppRole[];
  children: ReactNode;
}

const roleHome: Record<AppRole, "/admin" | "/verifikator" | "/user"> = {
  admin: "/admin",
  verifikator: "/verifikator",
  customer: "/user",
};

export function ProtectedRoute({
  allowedRoles,
  children,
}: ProtectedRouteProps) {
  const { user, role, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;

    // Pengguna belum login
    if (!user) {
      void navigate({
        to: "/login",
        replace: true,
      });
      return;
    }

    // Pengguna memiliki role yang tidak sesuai
    if (role && !allowedRoles.includes(role)) {
      void navigate({
        to: roleHome[role],
        replace: true,
      });
    }
  }, [user, role, loading, allowedRoles, navigate]);

  // Menunggu proses autentikasi
  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Memeriksa hak akses...
        </p>
      </div>
    );
  }

  // Profil belum memiliki role
  if (!role) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="max-w-md text-center">
          <h1 className="text-xl font-bold">
            Role Belum Ditemukan
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Akun Anda belum memiliki role yang sesuai.
            Silakan hubungi administrator.
          </p>
        </div>
      </div>
    );
  }

  // Role tidak memiliki izin
  if (!allowedRoles.includes(role)) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Mengalihkan ke dashboard sesuai hak akses...
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
