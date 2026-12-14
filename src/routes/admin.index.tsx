import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, Database, Gauge, ShieldAlert, ShieldCheck, Users, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatCard, PageHeader, LoadingState, VerificationBadge } from "@/components/ledger/common";
import { EnergyConsumptionChart } from "@/components/ledger/EnergyConsumptionChart";
import { AddConsumptionModal } from "@/components/ledger/AddConsumptionModal";
import { aggregateByPeriod, customerOf, formatDateTime, formatKwh, useLedger } from "@/lib/ledger/store";
import { CUSTOMERS } from "@/lib/ledger/seed";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Dashboard Admin — Energy Ledger" },
      { name: "description", content: "Statistik konsumsi energi, catatan terverifikasi, dan aktivitas terbaru." },
      { property: "og:title", content: "Dashboard Admin — Energy Ledger" },
      { property: "og:description", content: "Kelola dan pantau ledger konsumsi listrik." },
    ],
  }),
  component: AdminDashboard,
});

function AdminDashboard() {
  const { ready, chain, statusOf, resetDemo } = useLedger();
  if (!ready) return <LoadingState />;
  const total = chain.reduce((s, b) => s + b.data.kwh, 0);
  const valid = chain.filter((b) => statusOf(b.data.id) === "valid").length;
  const invalid = chain.filter((b) => statusOf(b.data.id) === "invalid").length;
  const series = aggregateByPeriod(chain);
  const recent = [...chain].reverse().slice(0, 6);

  return (
    <>
      <PageHeader
        title="Dashboard Admin"
        description="Ringkasan ledger konsumsi listrik."
        actions={
          <>
            <Button variant="outline" onClick={async () => { await resetDemo(); toast.success("Data demo diatur ulang"); }}><RefreshCw className="h-4 w-4" /> Atur ulang demo</Button>
            <AddConsumptionModal />
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total pengguna" value={CUSTOMERS.length} icon={<Users className="h-5 w-5" />} hint={`${CUSTOMERS.length} meter listrik`} />
        <StatCard label="Total catatan" value={chain.length} icon={<Database className="h-5 w-5" />} />
        <StatCard label="Total konsumsi" value={formatKwh(Math.round(total))} icon={<Gauge className="h-5 w-5" />} />
        <StatCard label="Data valid" value={valid} icon={<ShieldCheck className="h-5 w-5" />} tone="success" />
        <StatCard label="Perlu diperiksa" value={invalid} icon={<ShieldAlert className="h-5 w-5" />} tone={invalid ? "danger" : "default"} hint="Hash tidak cocok / tautan rusak" />
        <StatCard label="Panjang rantai" value={`${chain.length} blok`} icon={<Activity className="h-5 w-5" />} tone="warning" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <EnergyConsumptionChart title="Tren konsumsi bulanan" data={series} />
        <EnergyConsumptionChart title="Perbandingan antarperiode" data={series} type="bar" />
      </div>
      <Card className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-medium">Aktivitas terbaru</p>
          <Button asChild variant="link" size="sm"><Link to="/admin/records">Lihat semua</Link></Button>
        </div>
        <ul className="divide-y">
          {recent.map((b) => (
            <li key={b.data.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
              <Link to="/records/$id" params={{ id: b.data.id }} className="min-w-0">
                <span className="font-mono text-xs">{b.data.id}</span> · {customerOf(b.data.customerId)?.name}
                <span className="block text-xs text-muted-foreground">{formatDateTime(b.timestamp)}</span>
              </Link>
              <div className="flex items-center gap-3">
                <span className="tabular-nums">{formatKwh(b.data.kwh)}</span>
                <VerificationBadge status={statusOf(b.data.id)} />
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
