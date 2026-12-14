import { describe, expect, it } from "vitest";
import { validateConsumption } from "@/lib/ledger/validation";
import { checkChain } from "@/lib/ledger/hash";
import { buildSeedChain } from "@/lib/ledger/seed";

describe("ledger rules", () => {
  it("rejects zero or negative kWh", () => {
    expect(validateConsumption({ period: "2026-05", kwh: "0" }).ok).toBe(false);
  });
  it("rejects invalid period", () => {
    expect(validateConsumption({ period: "2026-13", kwh: "10" }).ok).toBe(false);
  });
  it("accepts valid input", () => {
    expect(validateConsumption({ period: "2026-05", kwh: "245.5" }).ok).toBe(true);
  });
  it("detects tampered data", async () => {
    const chain = await buildSeedChain();
    expect(Object.values(await checkChain(chain)).every((c) => c.hashOk && c.linkOk)).toBe(true);
    const b = chain[3]!; chain[3] = { ...b, data: { ...b.data, kwh: 1 } };
    expect((await checkChain(chain))[b.data.id]!.hashOk).toBe(false);
  });
});
