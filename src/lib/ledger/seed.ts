import { createBlock, GENESIS_PREV, makeVerificationCode } from "./hash";
import type { Block, Customer, EnergyRecord } from "./types";

// Fully fictional demo identities and meters.
export const CUSTOMERS: Customer[] = [
  { id: "CUS-001", name: "Rumah Contoh A", meterId: "MTR-DEMO-1001", tariff: "R-1 / 1.300 VA" },
  { id: "CUS-002", name: "Toko Contoh B", meterId: "MTR-DEMO-1002", tariff: "B-1 / 2.200 VA" },
  { id: "CUS-003", name: "Kantor Contoh C", meterId: "MTR-DEMO-1003", tariff: "B-2 / 5.500 VA" },
  { id: "CUS-004", name: "Rumah Contoh D", meterId: "MTR-DEMO-1004", tariff: "R-1 / 900 VA" },
];

const BASE = [180, 420, 960, 120];

export function monthsBack(n: number, from = new Date(2026, 9, 1)) {
  const list: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(from.getFullYear(), from.getMonth() - i, 1);
    list.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
  }
  return list;
}

export function recordId(n: number) {
  return `REC-${String(n).padStart(4, "0")}`;
}

export async function buildSeedChain(): Promise<Block[]> {
  const months = monthsBack(9);
  const records: EnergyRecord[] = [];
  let n = 1;
  months.forEach((period, mi) => {
    CUSTOMERS.forEach((c, ci) => {
      const season = 1 + 0.18 * Math.sin((mi + ci) * 0.9);
      const kwh = Math.round(BASE[ci]! * season * 10) / 10;
      const [y, m] = period.split("-").map(Number);
      const recordedAt = new Date(Date.UTC(y!, m!, 1, 2 + ci, 15 * ci)).toISOString();
      const id = recordId(n++);
      records.push({ id, meterId: c.meterId, customerId: c.id, period, kwh, recordedAt, verificationCode: makeVerificationCode(id + recordedAt) });
    });
  });
  const chain: Block[] = [];
  for (const r of records) {
    const prev = chain.length ? chain[chain.length - 1]!.hash : GENESIS_PREV;
    chain.push(await createBlock(chain.length, r, prev));
  }
  return chain;
}
