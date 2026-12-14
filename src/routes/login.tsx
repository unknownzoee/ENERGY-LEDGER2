
import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      // 1. Autentikasi pengguna
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        throw error;
      }

      if (!data.user) {
        throw new Error("Data pengguna tidak ditemukan.");
      }

      // 2. Ambil role pengguna dari tabel profiles
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .maybeSingle();

      if (profileError) {
        throw new Error(
          `Login berhasil, tetapi gagal mengambil profil: ${profileError.message}`
        );
      }

      if (!profile?.role) {
        throw new Error(
          "Login berhasil, tetapi role pengguna belum ditemukan di tabel profiles."
        );
      }

      // 3. Arahkan pengguna sesuai role
      if (profile.role === "admin") {
        await navigate({ to: "/admin" });
      } else if (profile.role === "verifikator") {
        await navigate({ to: "/verifikator" });
      } else if (profile.role === "customer") {
        await navigate({ to: "/user" });
      } else {
        throw new Error(`Role pengguna tidak dikenali: ${profile.role}`);
      }
    } catch (error) {
      console.error("LOGIN ERROR:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : JSON.stringify(error)
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    setErrorMessage("");
    setSuccessMessage("");

    if (!email.trim()) {
      setErrorMessage("Masukkan email terlebih dahulu.");
      return;
    }

    setResetLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/update-password`,
        }
      );

      if (error) {
        throw error;
      }

      setSuccessMessage(
        "Email reset password berhasil dikirim. Silakan periksa Inbox atau folder Spam."
      );
    } catch (error) {
      console.error("RESET PASSWORD ERROR:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Gagal mengirim email reset password."
      );
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <Card className="w-full max-w-md p-8">
        <div className="mb-7 text-center">
          <h1 className="text-2xl font-bold tracking-tight">
            Energy Ledger
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Masuk ke akun Anda untuk melanjutkan
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="nama@email.com"
              required
              className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Masukkan password"
              required
              className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="text-right">
            <button
              type="button"
              onClick={handleResetPassword}
              disabled={resetLoading}
              className="text-sm text-primary hover:underline disabled:opacity-50"
            >
              {resetLoading ? "Mengirim email..." : "Lupa Password?"}
            </button>
          </div>

          {errorMessage && (
            <div className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div className="rounded-md border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-700">
              {successMessage}
            </div>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Sedang masuk..." : "Login"}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          <Link to="/" className="text-primary hover:underline">
            Kembali ke halaman utama
          </Link>
        </div>
      </Card>
    </main>
  );
}
