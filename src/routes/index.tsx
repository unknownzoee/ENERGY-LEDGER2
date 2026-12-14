
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Blocks,
  Fingerprint,
  Gauge,
  Link2,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navbar } from "@/components/ledger/Navbar";
import { DemoNotice } from "@/components/ledger/common";

import hero from "@/assets/hero-chain.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Energy Ledger — Catatan Konsumsi Listrik Terverifikasi",
      },
      {
        name: "description",
        content:
          "Pantau, catat, dan verifikasi data konsumsi listrik dengan simulasi blockchain berbasis hash SHA-256.",
      },
      {
        property: "og:title",
        content: "Energy Ledger — Catatan Konsumsi Listrik Terverifikasi",
      },
      {
        property: "og:description",
        content:
          "Transparansi dan integritas data konsumsi listrik dengan simulasi blockchain.",
      },
    ],
  }),
  component: Landing,
});

const FEATURES = [
  {
    icon: Gauge,
    title: "Pencatatan konsumsi",
    text: "Setiap pembacaan meter dicatat dengan periode, nilai kWh, dan timestamp.",
  },
  {
    icon: Fingerprint,
    title: "Hash SHA-256",
    text: "Setiap catatan menghasilkan sidik jari unik melalui Web Crypto API.",
  },
  {
    icon: Link2,
    title: "Rantai blok",
    text: "Setiap blok menyimpan hash blok sebelumnya sehingga perubahan mudah terdeteksi.",
  },
  {
    icon: ScanSearch,
    title: "Verifikasi publik",
    text: "Siapa pun dapat memeriksa catatan dengan kode verifikasi atau transaction hash.",
  },
  {
    icon: BarChart3,
    title: "Analitik energi",
    text: "Grafik tren dan perbandingan konsumsi untuk admin dan pelanggan.",
  },
  {
    icon: ShieldCheck,
    title: "Deteksi perubahan",
    text: "Simulasikan manipulasi data dan lihat sistem menandainya sebagai tidak valid.",
  },
];

const STEPS = [
  "Meter dibaca & dicatat",
  "Data di-hash SHA-256",
  "Blok ditautkan ke blok sebelumnya",
  "Publik memverifikasi kapan saja",
];

function Landing() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-navy text-navy-foreground">
        <img
          src={hero}
          alt=""
          width={1600}
          height={912}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-hero-overlay" />

        <div className="relative mx-auto max-w-7xl px-4 py-24 md:py-36">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-3 py-1 text-xs text-primary">
            <Blocks className="h-3.5 w-3.5" />
            Simulasi blockchain lokal
          </span>

          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            Data konsumsi listrik yang{" "}
            <span className="text-primary">
              dapat diverifikasi
            </span>
            .
          </h1>

          <p className="mt-5 max-w-xl text-navy-muted md:text-lg">
            Energy Ledger mencatat setiap pembacaan meter ke dalam
            rantai blok ber-hash, sehingga perubahan data langsung
            terdeteksi.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="shadow-glow">
              <Link to="/admin">
                Buka Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>

            <Button asChild size="lg" variant="secondary">
              <Link to="/verify">
                Verifikasi Catatan
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <h2 className="text-3xl font-semibold tracking-tight">
          Mengapa blockchain untuk energi?
        </h2>

        <p className="mt-2 max-w-2xl text-muted-foreground">
          Catatan yang tertaut secara kriptografis membuat riwayat
          konsumsi transparan dan sulit diubah diam-diam.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const FeatureIcon = feature.icon;

            return (
              <Card key={feature.title} className="p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <FeatureIcon className="h-5 w-5" />
                </div>

                <h3 className="mt-4 font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  {feature.text}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="border-y bg-card">
        <div className="mx-auto max-w-7xl px-4 py-20">
          <h2 className="text-3xl font-semibold tracking-tight">
            Cara kerja
          </h2>

          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {STEPS.map((step, index) => (
              <li key={step} className="relative">
                <span className="font-mono text-sm text-primary">
                  0{index + 1}
                </span>

                <div className="mt-2 h-px bg-border" />

                <p className="mt-3 font-medium">{step}</p>
              </li>
            ))}
          </ol>

          <DemoNotice className="mt-10 max-w-2xl" />
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">
          Coba sekarang
        </h2>

        <p className="mt-2 text-muted-foreground">
          Gunakan kode demo seperti yang tertera di dashboard
          untuk memverifikasi catatan.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link to="/verify">
              Verifikasi Data
            </Link>
          </Button>

          <Button asChild variant="outline">
            <Link to="/user">
              Dashboard Pelanggan
            </Link>
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-6 text-center text-xs text-muted-foreground">
        Energy Ledger · Demo dengan data fiktif
      </footer>
    </div>
  );
}
