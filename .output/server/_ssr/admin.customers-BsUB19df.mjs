import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./supabase-B5NS2vKN.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as Card, t as Button } from "./button-WIGrqYDG.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { f as RefreshCw, m as Pencil, o as Trash2, p as Plus, r as Users } from "../_libs/lucide-react.mjs";
import { a as LoadingState, o as PageHeader } from "./common-DkiIkXi3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.customers-BsUB19df.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function getErrorMessage(error) {
	if (typeof error === "object" && error !== null && "message" in error) return String(error.message);
	return "Terjadi kesalahan yang tidak diketahui.";
}
function CustomersPage() {
	const [customers, setCustomers] = (0, import_react.useState)([]);
	const [profiles, setProfiles] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [profileId, setProfileId] = (0, import_react.useState)("");
	const [meterId, setMeterId] = (0, import_react.useState)("");
	const [tariff, setTariff] = (0, import_react.useState)("");
	async function loadData() {
		setLoading(true);
		try {
			const [customerResult, profileResult] = await Promise.all([supabase.from("customers").select("id, profile_id, name, meter_id, tariff, created_at").order("created_at", { ascending: false }), supabase.from("profiles").select("id, full_name, role").eq("role", "customer").order("full_name", { ascending: true })]);
			if (customerResult.error) throw customerResult.error;
			if (profileResult.error) throw profileResult.error;
			setCustomers(customerResult.data ?? []);
			setProfiles(profileResult.data ?? []);
		} catch (error) {
			console.error("Detail error Supabase:", error);
			toast.error("Gagal mengambil data pelanggan.", {
				description: getErrorMessage(error),
				duration: 1e4
			});
		} finally {
			setLoading(false);
		}
	}
	(0, import_react.useEffect)(() => {
		loadData();
	}, []);
	function resetForm() {
		setEditingId(null);
		setProfileId("");
		setMeterId("");
		setTariff("");
	}
	function handleEdit(customer) {
		setEditingId(customer.id);
		setProfileId(customer.profile_id ?? "");
		setMeterId(customer.meter_id);
		setTariff(customer.tariff);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	}
	async function handleSubmit(event) {
		event.preventDefault();
		if (!profileId || !meterId.trim() || !tariff.trim()) {
			toast.error("Semua kolom wajib diisi.");
			return;
		}
		const selectedProfile = profiles.find((profile) => profile.id === profileId);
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
				tariff: tariff.trim()
			};
			if (editingId) {
				const { error } = await supabase.from("customers").update(payload).eq("id", editingId);
				if (error) throw error;
				toast.success("Data pelanggan berhasil diperbarui.");
			} else {
				const { error } = await supabase.from("customers").insert(payload);
				if (error) throw error;
				toast.success("Meter pelanggan berhasil ditambahkan.");
			}
			resetForm();
			await loadData();
		} catch (error) {
			console.error("Gagal menyimpan data:", error);
			toast.error("Gagal menyimpan data pelanggan.", {
				description: getErrorMessage(error),
				duration: 1e4
			});
		} finally {
			setSaving(false);
		}
	}
	async function handleDelete(customer) {
		if (!window.confirm(`Hapus meter ${customer.meter_id} milik ${customer.name}?`)) return;
		try {
			const { error } = await supabase.from("customers").delete().eq("id", customer.id);
			if (error) throw error;
			toast.success("Data meter berhasil dihapus.");
			if (editingId === customer.id) resetForm();
			await loadData();
		} catch (error) {
			console.error("Gagal menghapus data:", error);
			toast.error("Gagal menghapus data pelanggan.", {
				description: getErrorMessage(error),
				duration: 1e4
			});
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Data Pelanggan",
				description: "Kelola akun pelanggan dan beberapa meter listrik dalam satu akun.",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					onClick: () => void loadData(),
					disabled: loading,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "mr-2 h-4 w-4" }), "Muat ulang"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "space-y-4 p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-semibold",
						children: editingId ? "Edit Data Meter" : "Tambah Meter Pelanggan"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-sm font-medium",
									children: "Pilih Akun Pelanggan"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: profileId,
									onChange: (event) => setProfileId(event.target.value),
									className: "w-full rounded-md border bg-background px-3 py-2 text-sm",
									required: true,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "-- Pilih akun pelanggan --"
									}), profiles.map((profile) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: profile.id,
										children: profile.full_name || "Nama belum diisi"
									}, profile.id))]
								}),
								profiles.length === 0 && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Belum ada akun dengan role customer."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-sm font-medium",
								children: "Nomor Meter Listrik"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: meterId,
								onChange: (event) => setMeterId(event.target.value),
								placeholder: "Contoh: MTR-1001",
								className: "w-full rounded-md border bg-background px-3 py-2 text-sm",
								required: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-sm font-medium",
								children: "Tarif Listrik"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: tariff,
								onChange: (event) => setTariff(event.target.value),
								placeholder: "Contoh: R-1 1300 VA",
								className: "w-full rounded-md border bg-background px-3 py-2 text-sm",
								required: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								disabled: saving || loading,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), saving ? "Menyimpan..." : editingId ? "Simpan Perubahan" : "Tambah Meter"]
							}), editingId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "outline",
								onClick: resetForm,
								children: "Batal Edit"
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "space-y-4 p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-semibold",
					children: "Daftar Meter Pelanggan"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Total ",
						customers.length,
						" data meter listrik."
					]
				})] }), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingState, {}) : customers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-8 text-center text-sm text-muted-foreground",
					children: "Belum ada data pelanggan."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3",
									children: "Nama Pelanggan"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3",
									children: "Nomor Meter"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3",
									children: "Tarif"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3",
									children: "Aksi"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: customers.map((customer) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-3 font-medium",
									children: customer.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-3 font-mono",
									children: customer.meter_id
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-3",
									children: customer.tariff
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "icon",
											variant: "outline",
											onClick: () => handleEdit(customer),
											title: "Edit",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "icon",
											variant: "destructive",
											onClick: () => void handleDelete(customer),
											title: "Hapus",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
										})]
									})
								})
							]
						}, customer.id)) })]
					})
				})]
			})
		]
	});
}
//#endregion
export { CustomersPage as component };
