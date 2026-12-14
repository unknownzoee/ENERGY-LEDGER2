
import { useEffect, useState } from "react";
import {
  createFileRoute,
  useNavigate,
} from "@tanstack/react-router";
import {
  ScanSearch,
  SearchX,
  ShieldCheck,
  History,
} from "lucide-react";

import { Navbar } from "@/components/ledger/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import {
  BlockDetails,
  IntegrityStatusCard,
} from "@/components/ledger/BlockDetails";

import { SolanaPublishButton } from "@/components/ledger/SolanaPublishButton";

import {
  EmptyState,
  LoadingState,
  VerificationBadge,
} from "@/components/ledger/common";

import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth/AuthProvider";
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

type VerificationHistory = {
  id: string;
  verifier_id: string;
  decision: "approved" | "rejected";
  notes: string | null;
  created_at: string;
};

export const Route = createFileRoute("/verify")({
  head: () => ({
    meta: [
      { title: "Verifikasi Data Konsumsi — Energy Ledger" },
      {
        name: "description",
        content: "Periksa keaslian catatan konsumsi listrik.",
      },
      {
        property: "og:title",
        content: "Verifikasi Data Konsumsi — Energy Ledger",
      },
    ],
  }),
  component: VerifyPage,
});

function VerifyPage() {
  const { user, role, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [q, setQ] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [notFound, setNotFound] = useState("");

  const [history, setHistory] = useState<VerificationHistory[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");

  const [result, setResult] = useState<{
    block: Block;
    check: BlockCheck;
    decision: string | null;
    query: string;
  } | null>(null);

  const canVerify = role === "admin" || role === "verifikator";
  const isAdmin = role === "admin";

  // Customer tidak boleh membuka halaman verifikasi.
  useEffect(() => {
    if (!authLoading && user && role === "customer") {
      void navigate({
        to: "/user",
        replace: true,
      });
    }
  }, [authLoading, user, role, navigate]);

  // Mengambil riwayat verifikasi.
  const loadHistory = async (recordId: string) => {
    setHistoryLoading(true);
    setHistoryError("");

    try {
      const { data, error: historyFetchError } = await supabase
        .from("verifications")
        .select("id, verifier_id, decision, notes, created_at")
        .eq("record_id", recordId)
        .order("created_at", { ascending: false });

      if (historyFetchError) throw historyFetchError;

      const rows = (data ?? []) as VerificationHistory[];

      setHistory(rows);

      return rows;
    } catch (err) {
      console.error("Gagal mengambil riwayat verifikasi:", err);

      setHistoryError(
        err instanceof Error
          ? err.message
          : "Gagal mengambil riwayat verifikasi."
      );

      return [];
    } finally {
      setHistoryLoading(false);
    }
  };

  // Mengambil keputusan terbaru dari tabel verifications.
  const loadLatestDecision = async (
    recordId: string
  ): Promise<string | null> => {
    const { data, error: latestError } = await supabase
      .from("verifications")
      .select("decision")
      .eq("record_id", recordId)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (latestError) throw latestError;

    return data?.decision ?? null;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    const value = q.trim();

    if (
      value.length < 4 ||
      value.length > 70 ||
      !/^[A-Za-z0-9-]+$/.test(value)
    ) {
      setError(
        "Masukkan kode verifikasi, UUID catatan, atau hash yang valid."
      );
      return;
    }

    setLoading(true);
    setError("");
    setActionError("");
    setNotFound("");
    setResult(null);
    setHistory([]);
    setHistoryError("");
    setNotes("");

    try {
      const { data, error: lookupError } = await supabase.rpc(
        "lookup_energy_record",
        { search_key: value }
      );

      if (lookupError) throw lookupError;

      const record = (data as LookupResult[] | null)?.[0];

      if (!record) {
        setNotFound(value);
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

      const block: Block = {
        index: record.block_index,
        timestamp: normalizedTimestamp,
        data: energyRecord,
        previousHash: record.previous_hash,
        hash: record.hash,
      };

      const serialized = JSON.stringify([
        energyRecord.id,
        energyRecord.meterId,
        energyRecord.customerId,
        energyRecord.period,
        energyRecord.kwh,
        energyRecord.recordedAt,
        energyRecord.verificationCode,
      ]);

      const payload = `${block.index}|${block.timestamp}|${serialized}|${block.previousHash}`;

      const recomputedHash = await sha256(payload);
      const hashOk = recomputedHash === block.hash;

      const expectedPreviousHash =
        block.index === 0
          ? GENESIS_PREV
          : record.expected_previous_hash;

      const linkOk =
        block.previousHash === expectedPreviousHash;

      let latestDecision: string | null = null;

      if (canVerify) {
        // Admin dan Verifikator membaca keputusan langsung dari tabel.
        latestDecision = await loadLatestDecision(record.id);

        await loadHistory(record.id);
      } else {
        // Pengunjung publik menggunakan RPC yang sudah tersedia.
        const {
          data: verification,
          error: verificationError,
        } = await supabase.rpc("lookup_energy_verification", {
          search_record_id: record.id,
        });

        if (verificationError) throw verificationError;

        if (typeof verification === "string") {
          latestDecision = verification;
        } else if (
          verification &&
          typeof verification === "object"
        ) {
          const decisionData = verification as {
            decision?: string;
          };

          latestDecision = decisionData.decision ?? null;
        }
      }

      setResult({
        block,
        check: {
          hashOk,
          linkOk,
          recomputedHash,
        },
        decision: latestDecision,
        query: value,
      });
    } catch (err) {
      console.error("Gagal memverifikasi catatan:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat memeriksa catatan."
      );
    } finally {
      setLoading(false);
    }
  };

  // Menyimpan keputusan baru.
  const saveDecision = async (
    decision: "approved" | "rejected"
  ) => {
    if (!user || !canVerify || !result) {
      setActionError(
        "Silakan login menggunakan akun admin atau verifikator."
      );
      return;
    }

    if (
      decision === "approved" &&
      (!result.check.hashOk || !result.check.linkOk)
    ) {
      setActionError(
        "Catatan tidak dapat disetujui karena integritas hash tidak valid."
      );
      return;
    }

    if (decision === "rejected" && !notes.trim()) {
      setActionError(
        "Alasan penolakan wajib diisi sebelum menolak catatan."
      );
      return;
    }

    setSaving(true);
    setActionError("");

    try {
      const { error: insertError } = await supabase
        .from("verifications")
        .insert({
          record_id: result.block.data.id,
          verifier_id: user.id,
          decision,
          notes: notes.trim() || null,
        });

      if (insertError) throw insertError;

      // Gunakan keputusan yang baru berhasil disimpan.
      setResult((previous) =>
        previous
          ? {
              ...previous,
              decision,
            }
          : previous
      );

      setNotes("");

      // Muat ulang riwayat agar keputusan terbaru tampil.
      await loadHistory(result.block.data.id);
    } catch (err) {
      console.error("Gagal menyimpan keputusan:", err);

      setActionError(
        err instanceof Error
          ? err.message
          : "Gagal menyimpan keputusan verifikasi."
      );
    } finally {
      setSaving(false);
    }
  };

  // Tunggu autentikasi selesai.
  if (authLoading || (user && role === "customer")) {
    return <LoadingState />;
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-3xl space-y-6 px-4 py-12">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <ScanSearch className="h-6 w-6" />
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight">
            Verifikasi catatan energi
          </h1>

          <p className="mt-2 text-muted-foreground">
            Masukkan kode verifikasi, ID catatan, atau transaction hash.
          </p>
        </div>

        <Card className="p-4">
          <form
            onSubmit={submit}
            className="flex flex-col gap-2 sm:flex-row"
          >
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Contoh: EL-XXXXXXX"
              className="font-mono"
              maxLength={70}
              aria-label="Kode verifikasi"
            />

            <Button type="submit" disabled={loading}>
              {loading ? "Memeriksa..." : "Verifikasi"}
            </Button>
          </form>

          {error && (
            <p className="mt-2 text-xs text-destructive">
              {error}
            </p>
          )}
        </Card>

        {loading && <LoadingState />}

        {result && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              Hasil pemeriksaan:

              <VerificationBadge
                status={
                  result.check.hashOk && result.check.linkOk
                    ? "valid"
                    : "invalid"
                }
              />
            </div>

            <IntegrityStatusCard check={result.check} />

            <Card className="p-4">
              <p className="text-sm font-medium">
                Keputusan verifikator
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                {result.decision === "approved"
                  ? "Catatan telah disetujui."
                  : result.decision === "rejected"
                    ? "Catatan telah ditolak."
                    : "Belum ada keputusan verifikasi."}
              </p>
            </Card>

            {canVerify && (
              <>
                <Card className="space-y-4 p-5">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-primary" />

                    <h2 className="font-semibold">
                      Panel Keputusan Verifikator
                    </h2>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    Berikan keputusan terhadap catatan konsumsi energi ini.
                  </p>

                  <div className="space-y-2">
                    <label
                      htmlFor="verification-notes"
                      className="text-sm font-medium"
                    >
                      Catatan verifikasi
                    </label>

                    <textarea
                      id="verification-notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tuliskan catatan atau alasan penolakan..."
                      rows={3}
                      maxLength={1000}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                    />

                    <p className="text-xs text-muted-foreground">
                      Catatan wajib diisi jika memilih Rejected.
                    </p>
                  </div>

                  {result.decision && (
                    <p className="text-xs text-muted-foreground">
                      Keputusan sebelumnya:{" "}
                      {result.decision === "approved"
                        ? "Disetujui"
                        : "Ditolak"}. Keputusan baru akan disimpan sebagai
                      riwayat tambahan.
                    </p>
                  )}

                  {actionError && (
                    <p className="text-sm text-destructive">
                      {actionError}
                    </p>
                  )}

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button
                      type="button"
                      disabled={
                        saving ||
                        authLoading ||
                        !result.check.hashOk ||
                        !result.check.linkOk
                      }
                      onClick={() => void saveDecision("approved")}
                      className="flex-1"
                    >
                      {saving ? "Menyimpan..." : "Setujui (Approved)"}
                    </Button>

                    <Button
                      type="button"
                      variant="destructive"
                      disabled={saving || authLoading}
                      onClick={() => void saveDecision("rejected")}
                      className="flex-1"
                    >
                      {saving ? "Menyimpan..." : "Tolak (Rejected)"}
                    </Button>
                  </div>
                </Card>

                {/* Riwayat Verifikasi */}
                <Card className="space-y-4 p-5">
                  <div className="flex items-center gap-2">
                    <History className="h-5 w-5 text-primary" />

                    <h2 className="font-semibold">
                      Riwayat Verifikasi
                    </h2>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    Daftar seluruh keputusan verifikasi untuk catatan ini,
                    dari yang terbaru.
                  </p>

                  {historyLoading && (
                    <p className="text-sm text-muted-foreground">
                      Memuat riwayat verifikasi...
                    </p>
                  )}

                  {historyError && (
                    <p className="text-sm text-destructive">
                      Gagal memuat riwayat: {historyError}
                    </p>
                  )}

                  {!historyLoading &&
                    !historyError &&
                    history.length === 0 && (
                      <p className="text-sm text-muted-foreground">
                        Belum ada riwayat verifikasi.
                      </p>
                    )}

                  {!historyLoading && history.length > 0 && (
                    <div className="space-y-3">
                      {history.map((item, index) => (
                        <div
                          key={item.id}
                          className="rounded-lg border p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-semibold">
                              Verifikasi #{history.length - index}
                            </span>

                            <VerificationBadge
                              status={
                                item.decision === "approved"
                                  ? "valid"
                                  : "invalid"
                              }
                            />
                          </div>

                          <div className="mt-3 space-y-2 text-xs text-muted-foreground">
                            <p>
                              Verifikator:{" "}
                              <span className="font-mono text-foreground">
                                {item.verifier_id}
                              </span>
                            </p>

                            <p>
                              Waktu:{" "}
                              <span className="text-foreground">
                                {new Date(item.created_at).toLocaleString(
                                  "id-ID",
                                  {
                                    dateStyle: "medium",
                                    timeStyle: "medium",
                                  }
                                )}
                              </span>
                            </p>

                            <p>
                              Catatan:{" "}
                              <span className="text-foreground">
                                {item.notes || "Tidak ada catatan."}
                              </span>
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </>
            )}

            {!canVerify && (
              <p className="text-center text-xs text-muted-foreground">
                Login sebagai admin atau verifikator untuk melihat riwayat
                dan memberikan keputusan.
              </p>
            )}

            {/* Publikasi hash ke Solana hanya untuk Admin */}
            {isAdmin &&
              result.check.hashOk &&
              result.check.linkOk &&
              result.decision === "approved" && (
                <SolanaPublishButton
                  recordId={result.block.data.id}
                  recordHash={result.block.hash}
                />
              )}

            <BlockDetails
              block={result.block}
              check={result.check}
              publicView
            />
          </div>
        )}

        {notFound && (
          <Card>
            <EmptyState
              icon={<SearchX className="h-5 w-5" />}
              title="Tidak Ditemukan"
              description={`Tidak ada catatan untuk "${notFound}" dalam data sistem.`}
            />

            <div className="flex justify-center pb-6">
              <VerificationBadge status="notfound" />
            </div>
          </Card>
        )}

        <p className="text-center text-xs text-muted-foreground">
          Halaman publik tidak menampilkan identitas pelanggan maupun ID meter.
        </p>
      </main>
    </div>
  );
}
