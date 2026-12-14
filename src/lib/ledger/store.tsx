import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { checkChain, createBlock, GENESIS_PREV, makeVerificationCode } from "./hash";
import { buildSeedChain, CUSTOMERS, recordId } from "./seed";
import type { Block, BlockCheck, EnergyRecord, IntegrityStatus } from "./types";

const KEY = "energy-ledger-demo-v1";

interface LedgerCtx {
  ready: boolean;
  error: string | null;
  chain: Block[];
  checks: Record<string, BlockCheck>;
  statusOf: (id: string) => IntegrityStatus | "pending";
  addRecord: (input: { customerId: string; period: string; kwh: number }) => Promise<Block>;
  tamper: (id: string) => void;
  restore: (id: string) => void;
  resetDemo: () => Promise<void>;
  findBlock: (query: string) => Block | undefined;
}

const Ctx = createContext<LedgerCtx | null>(null);

export function LedgerProvider({ children }: { children: ReactNode }) {
  const [chain, setChain] = useState<Block[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checks, setChecks] = useState<Record<string, BlockCheck>>({});

  useEffect(() => {
    (async () => {
      try {
        const raw = localStorage.getItem(KEY);
        const parsed = raw ? (JSON.parse(raw) as Block[]) : null;
        setChain(parsed && Array.isArray(parsed) && parsed.length ? parsed : await buildSeedChain());
      } catch {
        setError("Gagal memuat data demo. Coba atur ulang data.");
        setChain(await buildSeedChain());
      } finally {
        setReady(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify(chain));
    let cancelled = false;
    checkChain(chain).then((c) => !cancelled && setChecks(c));
    return () => {
      cancelled = true;
    };
  }, [chain, ready]);

  const statusOf = useCallback(
    (id: string) => {
      const c = checks[id];
      if (!c) return "pending" as const;
      return c.hashOk && c.linkOk ? "valid" : "invalid";
    },
    [checks],
  );

  const addRecord: LedgerCtx["addRecord"] = useCallback(
    async ({ customerId, period, kwh }) => {
      const cust = CUSTOMERS.find((c) => c.id === customerId);
      if (!cust) throw new Error("Pelanggan tidak ditemukan");
      const id = recordId(chain.length + 1);
      const recordedAt = new Date().toISOString();
      const rec: EnergyRecord = { id, meterId: cust.meterId, customerId, period, kwh, recordedAt, verificationCode: makeVerificationCode(id + recordedAt) };
      const prev = chain.length ? chain[chain.length - 1]!.hash : GENESIS_PREV;
      const block = await createBlock(chain.length, rec, prev);
      setChain((c) => [...c, block]);
      return block;
    },
    [chain],
  );

  const tamper = useCallback((id: string) => {
    setChain((c) =>
      c.map((b) => {
        if (b.data.id !== id || b.tamperedOriginalKwh !== undefined) return b;
        const altered = Math.round(b.data.kwh * 0.6 * 10) / 10;
        return { ...b, tamperedOriginalKwh: b.data.kwh, data: { ...b.data, kwh: altered } };
      }),
    );
  }, []);

  const restore = useCallback((id: string) => {
    setChain((c) =>
      c.map((b) => {
        if (b.data.id !== id || b.tamperedOriginalKwh === undefined) return b;
        const { tamperedOriginalKwh, ...rest } = b;
        return { ...rest, data: { ...b.data, kwh: tamperedOriginalKwh } };
      }),
    );
  }, []);

  const resetDemo = useCallback(async () => {
    setChain(await buildSeedChain());
    setError(null);
  }, []);

  const findBlock = useCallback(
    (query: string) => {
      const q = query.trim().toLowerCase().replace(/^0x/, "");
      if (!q) return undefined;
      return chain.find((b) => b.data.verificationCode.toLowerCase() === q || b.data.id.toLowerCase() === q || b.hash === q);
    },
    [chain],
  );

  const value = useMemo(
    () => ({ ready, error, chain, checks, statusOf, addRecord, tamper, restore, resetDemo, findBlock }),
    [ready, error, chain, checks, statusOf, addRecord, tamper, restore, resetDemo, findBlock],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLedger() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useLedger must be inside LedgerProvider");
  return c;
}

export function customerOf(id: string) {
  return CUSTOMERS.find((c) => c.id === id);
}

export function formatKwh(n: number) {
  return `${n.toLocaleString("id-ID", { maximumFractionDigits: 1 })} kWh`;
}

export function formatPeriod(p: string) {
  const [y, m] = p.split("-").map(Number);
  return new Date(y!, m! - 1, 1).toLocaleDateString("id-ID", { month: "short", year: "numeric" });
}

export function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
}

export function aggregateByPeriod(blocks: Block[]) {
  const map = new Map<string, number>();
  for (const b of blocks) map.set(b.data.period, (map.get(b.data.period) ?? 0) + b.data.kwh);
  return [...map.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([period, kwh]) => ({ period, label: formatPeriod(period), kwh: Math.round(kwh * 10) / 10 }));
}
