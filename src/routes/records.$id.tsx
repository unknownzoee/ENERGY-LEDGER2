
import { useEffect, useState } from "react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, FileQuestion } from "lucide-react";

import { Navbar } from "@/components/ledger/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  BlockDetails,
  IntegrityStatusCard,
} from "@/components/ledger/BlockDetails";
import {
  EmptyState,
  LoadingState,
  VerificationBadge,
} from "@/components/ledger/common";

import { supabase } from "@/lib/supabase";
import { sha256, GENESIS_PREV } from "@/lib/ledger/hash";
import type {
  Block,
  BlockCheck,
  EnergyRecord,
} from "@/lib/ledger/types";

type LookupResult = {
  id: string;
  customer_id: string;
  meter_id: string;
  period: string;
  kwh: number;
  recorded_at: string;
  verification_code: string;
  block_index: number;
  previous_hash: string;
  hash: string;
  expected_previous_hash: string;
};

export const Route = createFileRoute("/records/$id")({
  head: ({ params }) => ({
    meta: [
      { title: `Catatan ${params.id} — Energy Ledger` },
      {
        name: "description",
        content: `Detail catatan konsumsi energi ${params.id}.`,
      },
      {
        property: "og:title",
        content: `Catatan ${params.id} — Energy Ledger`,
      },
    ],
  }),
  component: RecordDetail,
});

function RecordDetail() {
  const { id } = Route.useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  const [block, setBlock] = useState<Block | null>(null);
  const [check, setCheck] = useState<BlockCheck | null>(null);
  const [decision, setDecision] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadRecord = async () => {
      setLoading(true);
      setError("");
      setNotFound(false);
      setBlock(null);
      setCheck(null);
      setDecision(null);

      try {
        // Mengambil catatan dari Supabase.
        const { data, error: lookupError } = await supabase.rpc(
          "lookup_energy_record",
          { search_key: id }
        );

        if (lookupError) throw lookupError;

        const record = (data as LookupResult[] | null)?.[0];

        if (!record) {
          if (active) setNotFound(true);
          return;
        }

        const normalizedTimestamp = new Date(
          record.recorded_at
        ).toISOString();

        const energyRecord: EnergyRecord = {
          id: record.id,
          customerId: record.customer_id,
          meterId: record.meter_id,
          period: record.period,
          kwh: Number(record.kwh),
          recordedAt: normalizedTimestamp,
          verificationCode: record.verification_code,
        };

        const loadedBlock: Block = {
          index: record.block_index,
          timestamp: normalizedTimestamp,
          data: energyRecord,
          previousHash: record.previous_hash,
          hash: record.hash,
        };

        // Memeriksa ulang integritas hash.
        const serialized = JSON.stringify([
          energyRecord.id,
          energyRecord.meterId,
          energyRecord.customerId,
          energyRecord.period,
          energyRecord.kwh,
          energyRecord.recordedAt,
          energyRecord.verificationCode,
        ]);

        const payload = `${loadedBlock.index}|${loadedBlock.timestamp}|${serialized}|${loadedBlock.previousHash}`;

        const recomputedHash = await sha256(payload);
        const hashOk = recomputedHash === loadedBlock.hash;

        const expectedPreviousHash =
          loadedBlock.index === 0
            ? GENESIS_PREV
            : record.expected_previous_hash;

        const linkOk =
          loadedBlock.previousHash === expectedPreviousHash;

        // Mengambil keputusan verifikasi terbaru.
        const {
          data: verification,
          error: verificationError,
        } = await supabase.rpc("lookup_energy_verification", {
          search_record_id: record.id,
        });

        if (verificationError) throw verificationError;

        if (!active) return;

        setBlock(loadedBlock);

        setCheck({
          hashOk,
          linkOk,
          recomputedHash,
        });

        setDecision(
          typeof verification === "string"
            ? verification
            : null
        );
      } catch (err) {
        console.error("Gagal mengambil detail catatan:", err);

        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal mengambil detail catatan dari Supabase."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadRecord();

    return () => {
      active = false;
    };
  }, [id]);

  // Status badge judul mengikuti keputusan verifikator.
  const verificationStatus =
    decision === "approved"
      ? "valid"
      : decision === "rejected"
        ? "invalid"
        : "pending";

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-10">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.history.back()}
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali
        </Button>

        {loading && <LoadingState />}

        {error && (
          <Card className="p-5">
            <p className="font-semibold text-destructive">
              Gagal mengambil catatan
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {error}
            </p>
          </Card>
        )}

        {notFound && !loading && (
          <Card>
            <EmptyState
              icon={<FileQuestion className="h-5 w-5" />}
              title="Catatan tidak ditemukan"
              description={`Tidak ada catatan dengan ID ${id} di Supabase.`}
            />

            <div className="flex justify-center pb-6">
              <Button asChild variant="outline">
                <Link to="/admin/records">
                  Ke daftar catatan
                </Link>
              </Button>
            </div>
          </Card>
        )}

        {!loading && !error && block && check && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-semibold tracking-tight">
                Detail Catatan Konsumsi
              </h1>

              {/* Badge utama mengikuti keputusan verifikator */}
              <VerificationBadge
                status={verificationStatus}
              />
            </div>

            <Card className="space-y-3 p-5">
              <h2 className="font-semibold">
                Status Verifikasi Konsumsi
              </h2>

              <div className="flex flex-wrap items-center gap-2">
                <VerificationBadge
                  status={verificationStatus}
                />

                <span className="text-sm text-muted-foreground">
                  {decision === "approved"
                    ? "Catatan telah disetujui oleh verifikator."
                    : decision === "rejected"
                      ? "Catatan telah ditolak oleh verifikator."
                      : "Catatan belum memiliki keputusan verifikasi."}
                </span>
              </div>
            </Card>

            {/* Integritas hash tetap diperiksa secara terpisah */}
            <IntegrityStatusCard check={check} />

            <BlockDetails
              block={block}
              check={check}
              publicView
            />
          </div>
        )}
      </main>
    </div>
  );
}
