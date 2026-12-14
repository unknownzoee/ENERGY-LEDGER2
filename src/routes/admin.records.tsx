
import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ShieldCheck,
  ShieldAlert,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

import {
  PageHeader,
  LoadingState,
} from "@/components/ledger/common";
import { ConsumptionTable } from "@/components/ledger/ConsumptionTable";
import { AddConsumptionModal } from "@/components/ledger/AddConsumptionModal";
import { Button } from "@/components/ui/button";

import { supabase } from "@/lib/supabase";
import {
  checkChain,
  GENESIS_PREV,
} from "@/lib/ledger/hash";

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
  } | null;
}

type VerificationDecision = "approved" | "rejected";

interface VerificationRow {
  record_id: string;
  decision: VerificationDecision;
  created_at: string;
}

interface LatestVerification {
  decision: VerificationDecision;
  created_at: string;
}

export const Route = createFileRoute("/admin/records")({
  head: () => ({
    meta: [
      {
        title: "Data Konsumsi Energi — Energy Ledger",
      },
      {
        name: "description",
        content: "Daftar catatan konsumsi energi dari Supabase.",
      },
    ],
  }),
  component: RecordsPage,
});

function RecordsPage() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [checks, setChecks] = useState<Record<string, BlockCheck>>({});
  const [latestVerifications, setLatestVerifications] = useState<
    Record<string, LatestVerification>
  >({});

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Mengambil data konsumsi dan status verifikasi dari Supabase.
  const loadRecords = useCallback(async () => {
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
          meter_id
        )
      `)
      .order("block_index", { ascending: true });

    if (error) {
      throw new Error(error.message);
    }

    const records = (data ?? []) as unknown as SupabaseRecord[];

    const loadedBlocks: Block[] = records.map((record) => {
      const normalizedDate = new Date(
        record.recorded_at,
      ).toISOString();

      const energyRecord: EnergyRecord = {
        id: record.id,
        customerId: record.customer_id,
        meterId: record.customer?.meter_id ?? "-",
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

    // Memeriksa integritas hash.
    const result = await checkChain(loadedBlocks);

    if (loadedBlocks.length > 0) {
      const firstBlock = loadedBlocks[0]!;

      if (firstBlock.previousHash !== GENESIS_PREV) {
        result[firstBlock.data.id] = {
          ...result[firstBlock.data.id]!,
          linkOk: false,
        };
      }
    }

    setChecks(result);

    // Mengambil riwayat keputusan verifikasi.
    const { data: verificationData, error: verificationError } =
      await supabase
        .from("verifications")
        .select("record_id, decision, created_at")
        .order("created_at", { ascending: false });

    if (verificationError) {
      throw new Error(
        `Gagal mengambil status verifikasi: ${verificationError.message}`,
      );
    }

    const verificationRows =
      (verificationData ?? []) as VerificationRow[];

    // Menyimpan keputusan terbaru untuk setiap catatan.
    const latestMap: Record<string, LatestVerification> = {};

    for (const item of verificationRows) {
      if (!latestMap[item.record_id]) {
        latestMap[item.record_id] = {
          decision: item.decision,
          created_at: item.created_at,
        };
      }
    }

    setLatestVerifications(latestMap);

    return loadedBlocks;
  }, []);

  // Memuat data saat halaman dibuka.
  useEffect(() => {
    let active = true;

    async function initialLoad() {
      try {
        await loadRecords();
      } catch (error) {
        if (active) {
          toast.error("Gagal mengambil data konsumsi", {
            description:
              error instanceof Error
                ? error.message
                : "Terjadi kesalahan.",
          });
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void initialLoad();

    return () => {
      active = false;
    };
  }, [loadRecords]);

  // Memuat ulang data dari Supabase.
  const refresh = async () => {
    setRefreshing(true);

    try {
      await loadRecords();

      toast.success("Data konsumsi berhasil diperbarui");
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

  // Memeriksa ulang seluruh rantai hash.
  const runCheck = async () => {
    try {
      const result = await checkChain(blocks);

      if (blocks.length > 0) {
        const firstBlock = blocks[0]!;

        if (firstBlock.previousHash !== GENESIS_PREV) {
          result[firstBlock.data.id] = {
            ...result[firstBlock.data.id]!,
            linkOk: false,
          };
        }
      }

      setChecks(result);

      const bad = Object.entries(result).filter(
        ([, check]) => !check.hashOk || !check.linkOk,
      );

      if (bad.length === 0) {
        toast.success("Rantai utuh", {
          description: `${blocks.length} blok diperiksa. Semua hash cocok.`,
          icon: <ShieldCheck className="h-4 w-4" />,
        });
      } else {
        const details = bad.map(([id, check]) => {
          const problems: string[] = [];

          if (!check.hashOk) {
            problems.push("Hash data tidak cocok");
          }

          if (!check.linkOk) {
            problems.push("Previous hash tidak cocok");
          }

          return `${id}: ${problems.join(", ")}`;
        });

        toast.error(`${bad.length} blok bermasalah`, {
          description: details.join(" | "),
          icon: <ShieldAlert className="h-4 w-4" />,
        });
      }
    } catch (error) {
      toast.error("Gagal memeriksa integritas data", {
        description:
          error instanceof Error
            ? error.message
            : "Terjadi kesalahan.",
      });
    }
  };

  if (loading) {
    return <LoadingState />;
  }

  return (
    <>
      <PageHeader
        title="Data Konsumsi Energi"
        description="Data konsumsi diambil langsung dari Supabase. Integritas hash dan keputusan verifikasi ditampilkan secara terpisah."
        actions={
          <>
            <Button
              variant="outline"
              onClick={refresh}
              disabled={refreshing}
            >
              <RefreshCw className="h-4 w-4" />
              {refreshing ? "Memuat..." : "Refresh"}
            </Button>

            <Button
              variant="outline"
              onClick={runCheck}
            >
              <ShieldCheck className="h-4 w-4" />
              Periksa Rantai
            </Button>

            <AddConsumptionModal />
          </>
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border p-3">
          <p className="text-sm font-medium">
            Integritas Hash
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Memeriksa keaslian data dan hubungan antarblok SHA-256.
          </p>
        </div>

        <div className="rounded-lg border p-3">
          <p className="text-sm font-medium">
            Status Verifikasi
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Menampilkan keputusan terbaru dari verifikator di Supabase.
          </p>
        </div>
      </div>

      <ConsumptionTable
        blocks={blocks}
        checks={checks}
        latestVerifications={latestVerifications}
        adminActions
      />
    </>
  );
}
