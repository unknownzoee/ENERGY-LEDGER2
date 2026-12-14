
import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Database,
  Gauge,
  ShieldAlert,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

import { AppLayout } from "@/components/ledger/AppLayout";
import { ProtectedRoute } from "@/lib/auth/ProtectedRoute";
import { useAuth } from "@/lib/auth/AuthProvider";
import {
  LoadingState,
  PageHeader,
  StatCard,
} from "@/components/ledger/common";
import { EnergyConsumptionChart } from "@/components/ledger/EnergyConsumptionChart";
import { ConsumptionTable } from "@/components/ledger/ConsumptionTable";
import { Button } from "@/components/ui/button";

import { supabase } from "@/lib/supabase";
import {
  checkChain,
  GENESIS_PREV,
} from "@/lib/ledger/hash";
import { formatKwh } from "@/lib/ledger/store";

import type {
  Block,
  BlockCheck,
  EnergyRecord,
} from "@/lib/ledger/types";

interface SupabaseRecord {
  id: string;
  customer_id: string;
  period: string;
  kwh: number | string;
  recorded_at: string;
  verification_code: string;
  block_index: number;
  previous_hash: string;
  hash: string;
  customer: {
    name: string;
    meter_id: string;
    tariff: string | number;
  } | null;
}

interface LatestVerification {
  decision: "approved" | "rejected";
  created_at: string;
}

export const Route = createFileRoute("/user")({
  head: () => ({
    meta: [
      { title: "Dashboard Pelanggan — Energy Ledger" },
      {
        name: "description",
        content:
          "Ringkasan konsumsi listrik, grafik penggunaan, dan status verifikasi catatan Anda.",
      },
    ],
  }),
  component: UserDashboard,
});

function UserDashboard() {
  const { user, loading: authLoading } = useAuth();

  const [blocks, setBlocks] = useState<Block[]>([]);
  const [checks, setChecks] = useState<Record<string, BlockCheck>>({});
  const [latestVerifications, setLatestVerifications] =
    useState<Record<string, LatestVerification>>({});

  const [customerName, setCustomerName] = useState("");
  const [meterId, setMeterId] = useState("-");
  const [tariff, setTariff] = useState("-");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadRecords = useCallback(async () => {
    if (!user) return;

    const { data: customer, error: customerError } = await supabase
      .from("customers")
      .select("id, name, meter_id, tariff")
      .eq("profile_id", user.id)
      .maybeSingle();

    if (customerError) {
      throw new Error(customerError.message);
    }

    if (!customer) {
      setCustomerName(user.email ?? "Pelanggan");
      setMeterId("-");
      setTariff("-");
      setBlocks([]);
      setChecks({});
      setLatestVerifications({});
      return;
    }

    setCustomerName(customer.name);
    setMeterId(customer.meter_id);
    setTariff(String(customer.tariff));

    const { data, error } = await supabase
      .from("energy_records")
      .select(`
        id,
        customer_id,
        period,
        kwh,
        recorded_at,
        verification_code,
        block_index,
        previous_hash,
        hash,
        customer:customers (
          name,
          meter_id,
          tariff
        )
      `)
      .eq("customer_id", customer.id)
      .order("block_index", { ascending: true });

    if (error) {
      throw new Error(error.message);
    }

    const records = (data ?? []) as unknown as SupabaseRecord[];

    const loadedBlocks: Block[] = records.map((record) => {
      const normalizedDate = new Date(record.recorded_at).toISOString();

      const energyRecord: EnergyRecord = {
        id: record.id,
        customerId: record.customer_id,
        meterId: record.customer?.meter_id ?? customer.meter_id,
        period: record.period,
        kwh: Number(record.kwh),
        recordedAt: normalizedDate,
        verificationCode: record.verification_code,
      };

      return {
        index: record.block_index,
        timestamp: normalizedDate,
        data: energyRecord,
        previousHash: record.previous_hash,
        hash: record.hash,
      };
    });

    setBlocks(loadedBlocks);

    const result = await checkChain(loadedBlocks);

    if (loadedBlocks.length > 0) {
      const firstBlock = loadedBlocks[0]!;

      if (firstBlock.index === 0 && firstBlock.previousHash !== GENESIS_PREV) {
        result[firstBlock.data.id] = {
          ...result[firstBlock.data.id]!,
          linkOk: false,
        };
      }
    }

    setChecks(result);

    // Ambil status verifikasi melalui RPC agar sesuai dengan RLS.
    const latestMap: Record<string, LatestVerification> = {};

    const verificationResults = await Promise.all(
      loadedBlocks.map(async (block) => {
        const { data: verificationData, error: verificationError } =
          await supabase.rpc("lookup_energy_verification", {
            search_record_id: block.data.id,
          });

        if (verificationError) {
          throw new Error(verificationError.message);
        }

        return {
          recordId: block.data.id,
          data: verificationData,
        };
      }),
    );

    for (const item of verificationResults) {
      const verification = Array.isArray(item.data)
        ? item.data[0]
        : item.data;

      if (
        verification &&
        (verification.decision === "approved" ||
          verification.decision === "rejected")
      ) {
        latestMap[item.recordId] = {
          decision: verification.decision,
          created_at: verification.created_at ?? "",
        };
      }
    }

    setLatestVerifications(latestMap);
  }, [user]);

  useEffect(() => {
    if (authLoading) return;

    let active = true;

    async function initialLoad() {
      try {
        await loadRecords();
      } catch (error) {
        if (active) {
          toast.error("Gagal mengambil data pelanggan", {
            description:
              error instanceof Error
                ? error.message
                : "Terjadi kesalahan.",
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void initialLoad();

    return () => {
      active = false;
    };
  }, [authLoading, loadRecords]);

  const refresh = async () => {
    setRefreshing(true);

    try {
      await loadRecords();
      toast.success("Data berhasil diperbarui");
    } catch (error) {
      toast.error("Gagal memperbarui data", {
        description:
          error instanceof Error
            ? error.message
            : "Terjadi kesalahan.",
      });
    } finally {
      setRefreshing(false);
    }
  };

  const total = blocks.reduce(
    (sum, block) => sum + block.data.kwh,
    0,
  );

  const valid = blocks.filter((block) => {
    const check = checks[block.data.id];
    return check?.hashOk && check?.linkOk;
  }).length;

  const series = blocks.reduce<
    { label: string; period: string; kwh: number }[]
  >((result, block) => {
    const existing = result.find(
      (item) => item.period === block.data.period,
    );

    if (existing) {
      existing.kwh += block.data.kwh;
    } else {
      result.push({
        label: block.data.period,
        period: block.data.period,
        kwh: block.data.kwh,
      });
    }

    return result.sort((a, b) =>
      a.period.localeCompare(b.period),
    );
  }, []);

  const average = blocks.length ? total / blocks.length : 0;

  if (authLoading || loading) {
    return <LoadingState />;
  }

  return (
    <ProtectedRoute allowedRoles={["customer"]}>
      <AppLayout role="user">
        <PageHeader
          title={`Halo, ${customerName || "Pelanggan"}`}
          description={`Meter ${meterId} · Tarif ${tariff}`}
          actions={
            <Button
              variant="outline"
              onClick={refresh}
              disabled={refreshing}
            >
              <RefreshCw className="h-4 w-4" />
              {refreshing ? "Memuat..." : "Refresh"}
            </Button>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total konsumsi"
            value={formatKwh(Math.round(total))}
            icon={<Gauge className="h-5 w-5" />}
          />

          <StatCard
            label="Rata-rata / bulan"
            value={formatKwh(Math.round(average))}
            icon={<Database className="h-5 w-5" />}
          />

          <StatCard
            label="Catatan valid"
            value={valid}
            icon={<ShieldCheck className="h-5 w-5" />}
            tone="success"
          />

          <StatCard
            label="Perlu diperiksa"
            value={blocks.length - valid}
            icon={<ShieldAlert className="h-5 w-5" />}
            tone={blocks.length - valid ? "danger" : "default"}
          />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <EnergyConsumptionChart
            title="Penggunaan listrik bulanan"
            data={series}
          />

          <EnergyConsumptionChart
            title="Perbandingan per bulan"
            data={series}
            type="bar"
          />
        </div>

        <div>
          <h2 className="mb-3 font-semibold">
            Riwayat pencatatan
          </h2>

          <ConsumptionTable
            blocks={blocks}
            checks={checks}
            latestVerifications={latestVerifications}
          />
        </div>
      </AppLayout>
    </ProtectedRoute>
  );
}
