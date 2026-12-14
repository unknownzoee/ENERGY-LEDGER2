
import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/ledger/AppLayout";
import {
  formatKwh,
  formatPeriod,
  useLedger,
  customerOf,
} from "@/lib/ledger/store";
import { CUSTOMERS } from "@/lib/ledger/seed";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type AIMode = "assistant" | "analysis" | "saving" | "blockchain";

const MODES: {
  id: AIMode;
  title: string;
  description: string;
}[] = [
  {
    id: "assistant",
    title: "AI Assistant",
    description: "Konsultasi energi dan listrik",
  },
  {
    id: "analysis",
    title: "Analisis Konsumsi",
    description: "Analisis data penggunaan listrik",
  },
  {
    id: "saving",
    title: "Rekomendasi Hemat",
    description: "Saran penghematan berdasarkan data",
  },
  {
    id: "blockchain",
    title: "Blockchain Analyzer",
    description: "Analisis integritas catatan",
  },
];

const QUICK_PROMPTS: Record<AIMode, string[]> = {
  assistant: [
    "Bagaimana cara menghemat listrik?",
    "Apa itu blockchain energi?",
    "Apa manfaat Energy Ledger?",
  ],
  analysis: [
    "Analisis konsumsi listrik saya.",
    "Berapa rata-rata konsumsi per bulan?",
    "Bagaimana perubahan konsumsi saya?",
  ],
  saving: [
    "Berikan rekomendasi penghematan listrik.",
    "Peralatan apa yang sebaiknya saya hemat?",
    "Bagaimana mengurangi konsumsi bulanan?",
  ],
  blockchain: [
    "Periksa kondisi blockchain saya.",
    "Apakah ada catatan yang tidak valid?",
    "Jelaskan cara kerja hash blockchain.",
  ],
};

export const Route = createFileRoute("/ai")({
  head: () => ({
    meta: [
      { title: "Energy AI Assistant — Energy Ledger" },
      {
        name: "description",
        content:
          "AI untuk analisis konsumsi listrik dan integritas blockchain Energy Ledger.",
      },
    ],
  }),
  component: AIPage,
});

function AIPage() {
  const {
    ready,
    chain,
    statusOf,
  } = useLedger();

  const [customerId, setCustomerId] = useState(CUSTOMERS[0]!.id);
  const [mode, setMode] = useState<AIMode>("assistant");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const customer = customerOf(customerId) ?? CUSTOMERS[0]!;

  const customerBlocks = chain
    .filter((block) => block.data.customerId === customerId)
    .sort((a, b) => a.data.period.localeCompare(b.data.period));

  const totalKwh = customerBlocks.reduce(
    (total, block) => total + block.data.kwh,
    0,
  );

  const averageKwh = customerBlocks.length
    ? totalKwh / customerBlocks.length
    : 0;

  const validCount = customerBlocks.filter(
    (block) => statusOf(block.data.id) === "valid",
  ).length;

  const invalidCount = customerBlocks.filter(
    (block) => statusOf(block.data.id) === "invalid",
  ).length;

  const pendingCount = customerBlocks.filter(
    (block) => statusOf(block.data.id) === "pending",
  ).length;

  const allInvalid = chain.filter(
    (block) => statusOf(block.data.id) === "invalid",
  ).length;

  const previous = customerBlocks.at(-2);
  const latest = customerBlocks.at(-1);

  const changePercent =
    previous && latest && previous.data.kwh !== 0
      ? ((latest.data.kwh - previous.data.kwh) /
          previous.data.kwh) *
        100
      : null;

  const context = {
    application: "Energy Ledger",
    mode,
    modeLabel: MODES.find((item) => item.id === mode)?.title,
    customer: {
      id: customer.id,
      name: customer.name,
      meterId: customer.meterId,
      tariff: customer.tariff,
    },
    consumptionSummary: {
      totalKwh: Number(totalKwh.toFixed(2)),
      averageKwhPerMonth: Number(averageKwh.toFixed(2)),
      recordCount: customerBlocks.length,
      latestPeriod: latest?.data.period ?? null,
      latestKwh: latest?.data.kwh ?? null,
      previousPeriod: previous?.data.period ?? null,
      previousKwh: previous?.data.kwh ?? null,
      changePercent:
        changePercent === null
          ? null
          : Number(changePercent.toFixed(2)),
    },
    blockchainSummary: {
      totalCustomerRecords: customerBlocks.length,
      validRecords: validCount,
      invalidRecords: invalidCount,
      pendingRecords: pendingCount,
      totalApplicationBlocks: chain.length,
      invalidBlocksAcrossApplication: allInvalid,
      note: "Blockchain ini merupakan simulasi demo berbasis aplikasi.",
    },
    monthlyRecords: customerBlocks.map((block) => ({
      id: block.data.id,
      period: block.data.period,
      periodLabel: formatPeriod(block.data.period),
      kwh: block.data.kwh,
      verificationCode: block.data.verificationCode,
      integrityStatus: statusOf(block.data.id),
      blockIndex: block.index,
    })),
  };

  async function sendMessage(text: string) {
    const question = text.trim();

    if (!question || loading || !ready) return;

    setError("");
    setMessage("");

    setMessages((old) => [
      ...old,
      { role: "user", content: question },
    ]);

    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: question,
          context,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "AI gagal memberikan jawaban.",
        );
      }

      setMessages((old) => [
        ...old,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Tidak dapat menghubungi server AI.",
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(message);
  }

  if (!ready) {
    return (
      <AppLayout role="user">
        <div className="p-8 text-center text-muted-foreground">
          Memuat data Energy Ledger...
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout role="user">
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Energy AI Assistant
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Asisten pintar untuk menganalisis konsumsi listrik dan
            integritas blockchain Energy Ledger.
          </p>
        </div>

        {/* Pilihan pelanggan */}
        <section className="rounded-xl border bg-card p-4">
          <label className="mb-2 block text-sm font-medium">
            Pilih pelanggan untuk dianalisis
          </label>

          <select
            value={customerId}
            onChange={(event) => setCustomerId(event.target.value)}
            className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
          >
            {CUSTOMERS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} — {item.id}
              </option>
            ))}
          </select>

          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Stat
              label="Total konsumsi"
              value={formatKwh(totalKwh)}
            />
            <Stat
              label="Rata-rata bulanan"
              value={formatKwh(averageKwh)}
            />
            <Stat
              label="Catatan valid"
              value={`${validCount} catatan`}
            />
            <Stat
              label="Catatan bermasalah"
              value={`${invalidCount} invalid`}
            />
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Meter: {customer.meterId} · Tarif: {customer.tariff}
          </p>
        </section>

        {/* Mode AI */}
        <section>
          <h2 className="mb-3 font-semibold">Pilih kemampuan AI</h2>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MODES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={`rounded-xl border p-4 text-left transition ${
                  mode === item.id
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : "bg-card hover:bg-muted/50"
                }`}
              >
                <span className="block text-sm font-semibold">
                  {item.title}
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  {item.description}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Chat */}
        <section className="overflow-hidden rounded-xl border bg-card">
          <div className="border-b p-4">
            <h2 className="font-semibold">
              {MODES.find((item) => item.id === mode)?.title}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              AI menggunakan ringkasan data pelanggan yang dipilih.
            </p>
          </div>

          <div className="min-h-72 space-y-4 p-4">
            {messages.length === 0 && (
              <div className="py-10 text-center">
                <div className="text-lg font-semibold">
                  Halo! Saya Energy AI.
                </div>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                  Saya siap membantu menganalisis data konsumsi listrik,
                  memberikan rekomendasi penghematan, dan memeriksa
                  integritas catatan blockchain.
                </p>
              </div>
            )}

            {messages.map((item, index) => (
              <div
                key={`${index}-${item.role}`}
                className={`flex ${
                  item.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm ${
                    item.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  {item.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="rounded-xl bg-muted p-3 text-sm text-muted-foreground">
                Energy AI sedang menganalisis data...
              </div>
            )}

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                <strong>Terjadi kesalahan:</strong> {error}
              </div>
            )}
          </div>

          <div className="border-t p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {QUICK_PROMPTS[mode].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={loading}
                  onClick={() => void sendMessage(prompt)}
                  className="rounded-full border px-3 py-2 text-xs transition hover:bg-muted disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tulis pertanyaan tentang energi..."
                maxLength={4000}
                disabled={loading}
                className="min-w-0 flex-1 rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
              />

              <button
                type="submit"
                disabled={loading || !message.trim()}
                className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "..." : "Kirim"}
              </button>
            </form>
          </div>
        </section>

        {/* Ringkasan blockchain */}
        <section className="rounded-xl border bg-card p-4">
          <h2 className="font-semibold">Status Blockchain</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Ringkasan integritas data pelanggan yang sedang dipilih.
          </p>

          <div className="mt-3 grid grid-cols-3 gap-3">
            <Stat label="Valid" value={String(validCount)} />
            <Stat label="Invalid" value={String(invalidCount)} />
            <Stat label="Pending" value={String(pendingCount)} />
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            AI menerima status verifikasi dari fungsi statusOf()
            pada aplikasi. AI tidak menghitung ulang hash blockchain.
          </p>
        </section>
      </div>
    </AppLayout>
  );
}

function Stat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border bg-background p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}
