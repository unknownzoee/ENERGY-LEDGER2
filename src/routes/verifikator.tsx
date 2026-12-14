
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

import { AppLayout } from "@/components/ledger/AppLayout";
import { ProtectedRoute } from "@/lib/auth/ProtectedRoute";

export const Route = createFileRoute("/verifikator")({
  component: VerifikatorPage,
});

function VerifikatorPage() {
  return (
    <ProtectedRoute allowedRoles={["verifikator"]}>
      <AppLayout role="verifikator">
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-7 w-7 text-primary" />
              <h1 className="text-2xl font-bold tracking-tight">
                Dashboard Verifikator
              </h1>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Periksa integritas data konsumsi listrik dan bukti transaksi
              blockchain Solana.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <SummaryCard
              title="Menunggu Verifikasi"
              value="—"
              description="Data yang belum diperiksa"
              icon={<Clock3 className="h-5 w-5" />}
            />
            <SummaryCard
              title="Data Terverifikasi"
              value="—"
              description="Data yang telah disetujui"
              icon={<CheckCircle2 className="h-5 w-5" />}
            />
            <SummaryCard
              title="Perlu Pemeriksaan"
              value="—"
              description="Data yang bermasalah"
              icon={<AlertTriangle className="h-5 w-5" />}
            />
          </div>

          <section className="rounded-xl border bg-card p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold">
                  Pemeriksaan Data Konsumsi
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Buka halaman pemeriksaan untuk melihat data dan memeriksa
                  integritas hash.
                </p>
              </div>

              <Link
                to="/verify"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Periksa Data
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          <div className="rounded-lg border border-dashed p-5 text-sm text-muted-foreground">
            Informasi transaksi Solana, riwayat persetujuan, dan hasil
            verifikasi akan ditampilkan di sini setelah integrasi backend
            dan blockchain selesai.
          </div>
        </div>
      </AppLayout>
    </ProtectedRoute>
  );
}

function SummaryCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">
          {title}
        </p>
        <span className="text-primary">{icon}</span>
      </div>
      <p className="mt-3 text-3xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
