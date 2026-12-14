
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth/AuthProvider";
import {
  createBlock,
  GENESIS_PREV,
  makeVerificationCode,
} from "@/lib/ledger/hash";
import type { EnergyRecord } from "@/lib/ledger/types";
import { validateConsumption } from "@/lib/ledger/validation";

interface CustomerOption {
  id: string;
  name: string;
  meter_id: string;
}

export function AddConsumptionModal() {
  const { user } = useAuth();

  const [open, setOpen] = useState(false);
  const [customers, setCustomers] = useState<CustomerOption[]>([]);
  const [customerId, setCustomerId] = useState("");
  const [period, setPeriod] = useState("");
  const [kwh, setKwh] = useState("");

  const [errors, setErrors] = useState<{
    period?: string;
    kwh?: string;
  }>({});

  const [saving, setSaving] = useState(false);
  const [loadingCustomers, setLoadingCustomers] = useState(true);

  // Mengambil daftar pelanggan dari Supabase
  useEffect(() => {
    let active = true;

    async function loadCustomers() {
      setLoadingCustomers(true);

      const { data, error } = await supabase
        .from("customers")
        .select("id, name, meter_id")
        .order("name", { ascending: true });

      if (!active) return;

      if (error) {
        toast.error("Gagal mengambil data pelanggan", {
          description: error.message,
        });
        setCustomers([]);
      } else {
        const list = (data ?? []) as CustomerOption[];

        setCustomers(list);

        if (list.length > 0) {
          setCustomerId(list[0]!.id);
        }
      }

      setLoadingCustomers(false);
    }

    void loadCustomers();

    return () => {
      active = false;
    };
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = validateConsumption({ period, kwh });

    setErrors(result.errors);

    if (!result.ok) {
      toast.error("Periksa kembali isian form");
      return;
    }

    if (!customerId) {
      toast.error("Pilih pelanggan terlebih dahulu");
      return;
    }

    if (!user) {
      toast.error("Sesi login tidak ditemukan. Silakan login kembali.");
      return;
    }

    const selectedCustomer = customers.find(
      (customer) => customer.id === customerId,
    );

    if (!selectedCustomer) {
      toast.error("Data pelanggan tidak ditemukan");
      return;
    }

    setSaving(true);

    try {
      // Mengambil blok terakhir dari Supabase
      const { data: lastRecord, error: lastRecordError } = await supabase
        .from("energy_records")
        .select("block_index, hash")
        .order("block_index", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (lastRecordError) {
        throw new Error(
          `Gagal mengambil blok terakhir: ${lastRecordError.message}`,
        );
      }

      // Menentukan nomor blok dan hash sebelumnya
      const nextIndex = lastRecord
        ? lastRecord.block_index + 1
        : 0;

      const previousHash = lastRecord
        ? lastRecord.hash
        : GENESIS_PREV;

      // Membuat data catatan konsumsi
      const id = crypto.randomUUID();
      const recordedAt = new Date().toISOString();

      const record: EnergyRecord = {
        id,
        meterId: selectedCustomer.meter_id,
        customerId: selectedCustomer.id,
        period,
        kwh: result.kwh,
        recordedAt,
        verificationCode: makeVerificationCode(
          id + recordedAt,
        ),
      };

      // Membuat blok dan menghitung hash SHA-256
      const block = await createBlock(
        nextIndex,
        record,
        previousHash,
      );

      // Menyimpan catatan ke Supabase
      const { error: insertError } = await supabase
        .from("energy_records")
        .insert({
          id: block.data.id,
          customer_id: selectedCustomer.id,
          period: block.data.period,
          kwh: block.data.kwh,
          recorded_at: block.data.recordedAt,
          verification_code: block.data.verificationCode,
          block_index: block.index,
          previous_hash: block.previousHash,
          hash: block.hash,
          created_by: user.id,
        });

      if (insertError) {
        throw new Error(insertError.message);
      }

      toast.success("Catatan berhasil disimpan ke Supabase", {
        description: `Kode verifikasi: ${block.data.verificationCode}`,
      });

      setOpen(false);
      setPeriod("");
      setKwh("");
      setErrors({});
    } catch (err) {
      toast.error("Gagal menambahkan catatan", {
        description:
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat menyimpan data.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4" />
          Tambah Catatan
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tambah catatan konsumsi</DialogTitle>

          <DialogDescription>
            Catatan akan disimpan ke Supabase dengan kode verifikasi
            dan hash SHA-256 yang terhubung ke blok sebelumnya.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={submit}
          className="space-y-4"
          noValidate
        >
          <div className="space-y-1.5">
            <Label>Pelanggan / Meter</Label>

            <Select
              value={customerId}
              onValueChange={setCustomerId}
              disabled={
                loadingCustomers ||
                customers.length === 0 ||
                saving
              }
            >
              <SelectTrigger>
                <SelectValue
                  placeholder={
                    loadingCustomers
                      ? "Memuat pelanggan..."
                      : "Pilih pelanggan"
                  }
                />
              </SelectTrigger>

              <SelectContent>
                {customers.map((customer) => (
                  <SelectItem
                    key={customer.id}
                    value={customer.id}
                  >
                    {customer.name} · {customer.meter_id}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {!loadingCustomers && customers.length === 0 && (
              <p className="text-xs text-destructive">
                Belum ada data pelanggan. Tambahkan pelanggan
                terlebih dahulu.
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="period">
              Periode pencatatan
            </Label>

            <Input
              id="period"
              type="month"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              max="2099-12"
              disabled={saving}
            />

            {errors.period && (
              <p className="text-xs text-destructive">
                {errors.period}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="kwh">
              Konsumsi energi (kWh)
            </Label>

            <Input
              id="kwh"
              inputMode="decimal"
              value={kwh}
              onChange={(e) => setKwh(e.target.value)}
              placeholder="cth. 245.5"
              disabled={saving}
            />

            {errors.kwh && (
              <p className="text-xs text-destructive">
                {errors.kwh}
              </p>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={saving}
            >
              Batal
            </Button>

            <Button
              type="submit"
              disabled={
                saving ||
                loadingCustomers ||
                customers.length === 0
              }
            >
              {saving ? "Menyimpan..." : "Simpan & Hash"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
