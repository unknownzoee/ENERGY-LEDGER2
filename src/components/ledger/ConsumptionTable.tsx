import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { Block, BlockCheck } from "@/lib/ledger/types";
import {
  formatKwh,
  formatPeriod,
} from "@/lib/ledger/store";

import {
  CopyButton,
  EmptyState,
} from "./common";

const PAGE = 10;

type VerificationDecision = "approved" | "rejected";

interface LatestVerification {
  decision: VerificationDecision;
  created_at: string;
}

interface ConsumptionTableProps {
  blocks?: Block[];
  checks?: Record<string, BlockCheck>;
  latestVerifications?: Record<string, LatestVerification>;
  adminActions?: boolean;
  showFilters?: boolean;
}

export function ConsumptionTable({
  blocks = [],
  checks = {},
  latestVerifications = {},
  adminActions = false,
  showFilters = true,
}: ConsumptionTableProps) {
  const [q, setQ] = useState("");
  const [period, setPeriod] = useState("all");
  const [integrityFilter, setIntegrityFilter] = useState("all");
  const [verificationFilter, setVerificationFilter] = useState("all");
  const [page, setPage] = useState(0);

  // Status integritas hash.
  const integrityOf = (id: string) => {
    const check = checks?.[id];

    if (!check) return "pending";

    return check.hashOk && check.linkOk
      ? "valid"
      : "invalid";
  };

  // Status keputusan verifikator dari Supabase.
  const verificationOf = (id: string) => {
    const verification = latestVerifications?.[id];

    return verification?.decision ?? "pending";
  };

  const periods = useMemo(
    () =>
      [...new Set(blocks.map((b) => b.data.period))]
        .sort()
        .reverse(),
    [blocks],
  );

  // Pencarian dan filter.
  const filtered = useMemo(() => {
    const search = q.trim().toLowerCase();

    return [...blocks]
      .sort((a, b) => b.index - a.index)
      .filter((b) =>
        period === "all"
          ? true
          : b.data.period === period,
      )
      .filter((b) =>
        integrityFilter === "all"
          ? true
          : integrityOf(b.data.id) === integrityFilter,
      )
      .filter((b) =>
        verificationFilter === "all"
          ? true
          : verificationOf(b.data.id) === verificationFilter,
      )
      .filter((b) => {
        if (!search) return true;

        const values = [
          b.data.id,
          b.data.meterId,
          b.data.verificationCode,
          b.data.customerId,
          b.hash,
        ];

        return values.some((value) =>
          String(value ?? "").toLowerCase().includes(search),
        );
      });
  }, [
    blocks,
    checks,
    latestVerifications,
    q,
    period,
    integrityFilter,
    verificationFilter,
  ]);

  const pages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE),
  );

  const current = Math.min(page, pages - 1);

  const rows = filtered.slice(
    current * PAGE,
    current * PAGE + PAGE,
  );

  const resetPage = () => setPage(0);

  return (
    <Card className="overflow-hidden">
      {showFilters && (
        <div className="flex flex-col gap-2 border-b p-4 md:flex-row md:flex-wrap">
          <div className="relative min-w-0 flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                resetPage();
              }}
              placeholder="Cari ID, meter, kode verifikasi..."
              className="pl-9"
              maxLength={80}
            />
          </div>

          <Select
            value={period}
            onValueChange={(value) => {
              setPeriod(value);
              resetPage();
            }}
          >
            <SelectTrigger className="md:w-40">
              <SelectValue placeholder="Periode" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">
                Semua periode
              </SelectItem>

              {periods.map((p) => (
                <SelectItem key={p} value={p}>
                  {formatPeriod(p)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={integrityFilter}
            onValueChange={(value) => {
              setIntegrityFilter(value);
              resetPage();
            }}
          >
            <SelectTrigger className="md:w-44">
              <SelectValue placeholder="Integritas hash" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">
                Semua integritas
              </SelectItem>
              <SelectItem value="valid">
                Hash Valid
              </SelectItem>
              <SelectItem value="invalid">
                Hash Tidak Valid
              </SelectItem>
              <SelectItem value="pending">
                Belum Diperiksa
              </SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={verificationFilter}
            onValueChange={(value) => {
              setVerificationFilter(value);
              resetPage();
            }}
          >
            <SelectTrigger className="md:w-44">
              <SelectValue placeholder="Status verifikasi" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">
                Semua verifikasi
              </SelectItem>
              <SelectItem value="pending">
                Pending
              </SelectItem>
              <SelectItem value="approved">
                Approved
              </SelectItem>
              <SelectItem value="rejected">
                Rejected
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {rows.length === 0 ? (
        <EmptyState
          title="Tidak ada catatan"
          description="Belum ada data atau coba ubah kata kunci dan filter."
        />
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID Catatan</TableHead>

                <TableHead className="hidden md:table-cell">
                  Meter
                </TableHead>

                <TableHead>Periode</TableHead>

                <TableHead className="text-right">
                  Konsumsi
                </TableHead>

                <TableHead className="hidden lg:table-cell">
                  Kode Verifikasi
                </TableHead>

                <TableHead>Integritas Hash</TableHead>

                <TableHead>Status Verifikasi</TableHead>

                <TableHead className="text-right">
                  Aksi
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {rows.map((b) => {
                const integrity = integrityOf(b.data.id);
                const verification = verificationOf(b.data.id);

                return (
                  <TableRow key={b.data.id}>
                    <TableCell className="font-mono text-xs font-medium">
                      {b.data.id}
                    </TableCell>

                    <TableCell className="hidden font-mono text-xs md:table-cell">
                      {b.data.meterId}
                    </TableCell>

                    <TableCell className="whitespace-nowrap">
                      {formatPeriod(b.data.period)}
                    </TableCell>

                    <TableCell className="whitespace-nowrap text-right tabular-nums">
                      {formatKwh(b.data.kwh)}
                    </TableCell>

                    <TableCell className="hidden lg:table-cell">
                      <span className="inline-flex items-center gap-1 font-mono text-xs">
                        {b.data.verificationCode}

                        <CopyButton
                          value={b.data.verificationCode}
                          label="Salin kode"
                        />
                      </span>
                    </TableCell>

                    {/* Status integritas hash */}
                    <TableCell>
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
                          integrity === "valid"
                            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                            : integrity === "invalid"
                              ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {integrity === "valid"
                          ? "Valid"
                          : integrity === "invalid"
                            ? "Tidak Valid"
                            : "Belum Diperiksa"}
                      </span>
                    </TableCell>

                    {/* Status keputusan verifikator */}
                    <TableCell>
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
                          verification === "approved"
                            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                            : verification === "rejected"
                              ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                              : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                        }`}
                      >
                        {verification === "approved"
                          ? "Approved"
                          : verification === "rejected"
                            ? "Rejected"
                            : "Pending"}
                      </span>
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                        >
                          <Link
                            to="/records/$id"
                            params={{ id: b.data.id }}
                          >
                            Detail
                          </Link>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      <div className="flex items-center justify-between border-t px-4 py-3 text-sm text-muted-foreground">
        <span>{filtered.length} catatan</span>

        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="outline"
            className="h-8 w-8"
            disabled={current === 0}
            onClick={() => setPage(current - 1)}
            aria-label="Sebelumnya"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <span className="tabular-nums">
            {current + 1} / {pages}
          </span>

          <Button
            size="icon"
            variant="outline"
            className="h-8 w-8"
            disabled={current >= pages - 1}
            onClick={() => setPage(current + 1)}
            aria-label="Berikutnya"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}