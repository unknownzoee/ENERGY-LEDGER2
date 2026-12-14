
import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Trash2, Plus, Users, RefreshCw } from "lucide-react";
import { toast } from "sonner";

import { supabase } from "@/lib/supabase";
import { PageHeader, LoadingState } from "@/components/ledger/common";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/customers")({
  component: CustomersPage,
});

type Customer = {
  id: string;
  profile_id: string | null;
  name: string;
  meter_id: string;
  tariff: string;
  created_at: string;
};

type CustomerProfile = {
  id: string;
  full_name: string | null;
  role: string;
};

function getErrorMessage(error: unknown): string {
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error
  ) {
    return String(error.message);
  }

  return "Terjadi kesalahan yang tidak diketahui.";
}

function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [profiles, setProfiles] = useState<CustomerProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [profileId, setProfileId] = useState("");
  const [meterId, setMeterId] = useState("");
  const [tariff, setTariff] = useState("");

  async function loadData() {
    setLoading(true);

    try {
      const [customerResult, profileResult] = await Promise.all([
        supabase
          .from("customers")
          .select("id, profile_id, name, meter_id, tariff, created_at")
          .order("created_at", { ascending: false }),

        supabase
          .from("profiles")
          .select("id, full_name, role")
          .eq("role", "customer")
          .order("full_name", { ascending: true }),
      ]);

      if (customerResult.error) {
        throw customerResult.error;
      }

      if (profileResult.error) {
        throw profileResult.error;
      }

      setCustomers((customerResult.data ?? []) as Customer[]);
      setProfiles((profileResult.data ?? []) as CustomerProfile[]);
    } catch (error) {
      console.error("Detail error Supabase:", error);

      toast.error("Gagal mengambil data pelanggan.", {
        description: getErrorMessage(error),
        duration: 10000,
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadData();
  }, []);

  function resetForm() {
    setEditingId(null);
    setProfileId("");
    setMeterId("");
    setTariff("");
  }

  function handleEdit(customer: Customer) {
    setEditingId(customer.id);
    setProfileId(customer.profile_id ?? "");
    setMeterId(customer.meter_id);
    setTariff(customer.tariff);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!profileId || !meterId.trim() || !tariff.trim()) {
      toast.error("Semua kolom wajib diisi.");
      return;
    }

    const selectedProfile = profiles.find(
      (profile) => profile.id === profileId
    );

    if (!selectedProfile) {
      toast.error("Akun pelanggan tidak ditemukan.");
      return;
    }

    if (!selectedProfile.full_name?.trim()) {
      toast.error("Nama akun pelanggan masih kosong.");
      return;
    }

    setSaving(true);

    try {
      const payload = {
        profile_id: profileId,
        name: selectedProfile.full_name,
        meter_id: meterId.trim(),
        tariff: tariff.trim(),
      };

      if (editingId) {
        const { error } = await supabase
          .from("customers")
          .update(payload)
          .eq("id", editingId);

        if (error) throw error;

        toast.success("Data pelanggan berhasil diperbarui.");
      } else {
        const { error } = await supabase
          .from("customers")
          .insert(payload);

        if (error) throw error;

        toast.success("Meter pelanggan berhasil ditambahkan.");
      }

      resetForm();
      await loadData();
    } catch (error) {
      console.error("Gagal menyimpan data:", error);

      toast.error("Gagal menyimpan data pelanggan.", {
        description: getErrorMessage(error),
        duration: 10000,
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(customer: Customer) {
    const confirmed = window.confirm(
      `Hapus meter ${customer.meter_id} milik ${customer.name}?`
    );

    if (!confirmed) return;

    try {
      const { error } = await supabase
        .from("customers")
        .delete()
        .eq("id", customer.id);

      if (error) throw error;

      toast.success("Data meter berhasil dihapus.");

      if (editingId === customer.id) {
        resetForm();
      }

      await loadData();
    } catch (error) {
      console.error("Gagal menghapus data:", error);

      toast.error("Gagal menghapus data pelanggan.", {
        description: getErrorMessage(error),
        duration: 10000,
      });
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Data Pelanggan"
        description="Kelola akun pelanggan dan beberapa meter listrik dalam satu akun."
        actions={
          <Button
            variant="outline"
            onClick={() => void loadData()}
            disabled={loading}
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Muat ulang
          </Button>
        }
      />

      <Card className="space-y-4 p-5">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          <h2 className="font-semibold">
            {editingId ? "Edit Data Meter" : "Tambah Meter Pelanggan"}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Pilih Akun Pelanggan
            </label>

            <select
              value={profileId}
              onChange={(event) => setProfileId(event.target.value)}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
              required
            >
              <option value="">-- Pilih akun pelanggan --</option>

              {profiles.map((profile) => (
                <option key={profile.id} value={profile.id}>
                  {profile.full_name || "Nama belum diisi"}
                </option>
              ))}
            </select>

            {profiles.length === 0 && !loading && (
              <p className="text-xs text-muted-foreground">
                Belum ada akun dengan role customer.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Nomor Meter Listrik
            </label>

            <input
              value={meterId}
              onChange={(event) => setMeterId(event.target.value)}
              placeholder="Contoh: MTR-1001"
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Tarif Listrik
            </label>

            <input
              value={tariff}
              onChange={(event) => setTariff(event.target.value)}
              placeholder="Contoh: R-1 1300 VA"
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
              required
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={saving || loading}>
              <Plus className="mr-2 h-4 w-4" />
              {saving
                ? "Menyimpan..."
                : editingId
                  ? "Simpan Perubahan"
                  : "Tambah Meter"}
            </Button>

            {editingId && (
              <Button
                type="button"
                variant="outline"
                onClick={resetForm}
              >
                Batal Edit
              </Button>
            )}
          </div>
        </form>
      </Card>

      <Card className="space-y-4 p-5">
        <div>
          <h2 className="font-semibold">Daftar Meter Pelanggan</h2>
          <p className="text-sm text-muted-foreground">
            Total {customers.length} data meter listrik.
          </p>
        </div>

        {loading ? (
          <LoadingState />
        ) : customers.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Belum ada data pelanggan.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="p-3">Nama Pelanggan</th>
                  <th className="p-3">Nomor Meter</th>
                  <th className="p-3">Tarif</th>
                  <th className="p-3">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {customers.map((customer) => (
                  <tr key={customer.id} className="border-b">
                    <td className="p-3 font-medium">
                      {customer.name}
                    </td>

                    <td className="p-3 font-mono">
                      {customer.meter_id}
                    </td>

                    <td className="p-3">
                      {customer.tariff}
                    </td>

                    <td className="p-3">
                      <div className="flex gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => handleEdit(customer)}
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>

                        <Button
                          size="icon"
                          variant="destructive"
                          onClick={() => void handleDelete(customer)}
                          title="Hapus"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
