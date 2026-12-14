export const MAX_KWH = 100000;

export function validateConsumption(input: { period: string; kwh: string }) {
  const errors: { period?: string; kwh?: string } = {};
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(input.period)) errors.period = "Pilih periode yang valid (bulan & tahun).";
  const raw = input.kwh.trim().replace(",", ".");
  const kwh = Number(raw);
  if (!raw || !/^\d+(\.\d{1,2})?$/.test(raw) || !Number.isFinite(kwh)) errors.kwh = "Masukkan angka positif, maksimal 2 desimal.";
  else if (kwh <= 0) errors.kwh = "Konsumsi harus lebih dari 0 kWh.";
  else if (kwh > MAX_KWH) errors.kwh = `Konsumsi maksimal ${MAX_KWH.toLocaleString("id-ID")} kWh.`;
  return { ok: Object.keys(errors).length === 0, errors, kwh };
}
