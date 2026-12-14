import type { Block, BlockCheck, EnergyRecord } from "./types";

export const GENESIS_PREV = "0".repeat(64);

export async function sha256(input: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Canonical serialization with fixed field order so hashes are reproducible. */
export function serializeRecord(r: EnergyRecord): string {
  return JSON.stringify([r.id, r.meterId, r.customerId, r.period, r.kwh, r.recordedAt, r.verificationCode]);
}

export function blockPayload(index: number, timestamp: string, data: EnergyRecord, previousHash: string) {
  return `${index}|${timestamp}|${serializeRecord(data)}|${previousHash}`;
}

export async function computeBlockHash(b: Pick<Block, "index" | "timestamp" | "data" | "previousHash">) {
  return sha256(blockPayload(b.index, b.timestamp, b.data, b.previousHash));
}

export async function createBlock(index: number, data: EnergyRecord, previousHash: string): Promise<Block> {
  const timestamp = data.recordedAt;
  const hash = await computeBlockHash({ index, timestamp, data, previousHash });
  return { index, timestamp, data, previousHash, hash };
}

export async function checkChain(chain: Block[]): Promise<Record<string, BlockCheck>> {
  const out: Record<string, BlockCheck> = {};
  for (let i = 0; i < chain.length; i++) {
    const b = chain[i]!;
    const recomputedHash = await computeBlockHash(b);
    const expectedPrev = i === 0 ? GENESIS_PREV : chain[i - 1]!.hash;
    out[b.data.id] = { hashOk: recomputedHash === b.hash, linkOk: b.previousHash === expectedPrev, recomputedHash };
  }
  return out;
}

export function txHash(b: Block) {
  return `0x${b.hash}`;
}

export function makeVerificationCode(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return `EL-${(h >>> 0).toString(36).toUpperCase().padStart(7, "0").slice(0, 7)}`;
}
