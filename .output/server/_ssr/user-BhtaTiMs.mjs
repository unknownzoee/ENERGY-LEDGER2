import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./supabase-B5NS2vKN.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as useAuth } from "./AuthProvider-BOg_acFN.mjs";
import { t as Button } from "./button-WIGrqYDG.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { O as Database, T as Gauge, c as ShieldAlert, f as RefreshCw, s as ShieldCheck } from "../_libs/lucide-react.mjs";
import { a as LoadingState, o as PageHeader, s as StatCard } from "./common-DkiIkXi3.mjs";
import { t as AppLayout } from "./AppLayout-DKTOb0yU.mjs";
import { t as ProtectedRoute } from "./ProtectedRoute-YIy1ps5O.mjs";
import { a as checkChain, l as formatKwh, n as GENESIS_PREV } from "./store-DGo1aODC.mjs";
import { t as EnergyConsumptionChart } from "./EnergyConsumptionChart-WIuMv4Yz.mjs";
import { t as ConsumptionTable } from "./ConsumptionTable-DYAMaSKK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/user-BhtaTiMs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function UserDashboard() {
	const { user, loading: authLoading } = useAuth();
	const [blocks, setBlocks] = (0, import_react.useState)([]);
	const [checks, setChecks] = (0, import_react.useState)({});
	const [latestVerifications, setLatestVerifications] = (0, import_react.useState)({});
	const [customerName, setCustomerName] = (0, import_react.useState)("");
	const [meterId, setMeterId] = (0, import_react.useState)("-");
	const [tariff, setTariff] = (0, import_react.useState)("-");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [refreshing, setRefreshing] = (0, import_react.useState)(false);
	const loadRecords = (0, import_react.useCallback)(async () => {
		if (!user) return;
		const { data: customer, error: customerError } = await supabase.from("customers").select("id, name, meter_id, tariff").eq("profile_id", user.id).maybeSingle();
		if (customerError) throw new Error(customerError.message);
		if (!customer) {
			setCustomerName(user.email ?? "Pelanggan");
			setMeterId("-");
			setTariff("-");
			setBlocks([]);
			setChecks({});
			setLatestVerifications({});
			return;
		}
		setCustomerName(customer.name);
		setMeterId(customer.meter_id);
		setTariff(String(customer.tariff));
		const { data, error } = await supabase.from("energy_records").select(`
        id,
        customer_id,
        period,
        kwh,
        recorded_at,
        verification_code,
        block_index,
        previous_hash,
        hash,
        customer:customers (
          name,
          meter_id,
          tariff
        )
      `).eq("customer_id", customer.id).order("block_index", { ascending: true });
		if (error) throw new Error(error.message);
		const loadedBlocks = (data ?? []).map((record) => {
			const normalizedDate = new Date(record.recorded_at).toISOString();
			const energyRecord = {
				id: record.id,
				customerId: record.customer_id,
				meterId: record.customer?.meter_id ?? customer.meter_id,
				period: record.period,
				kwh: Number(record.kwh),
				recordedAt: normalizedDate,
				verificationCode: record.verification_code
			};
			return {
				index: record.block_index,
				timestamp: normalizedDate,
				data: energyRecord,
				previousHash: record.previous_hash,
				hash: record.hash
			};
		});
		setBlocks(loadedBlocks);
		const result = await checkChain(loadedBlocks);
		if (loadedBlocks.length > 0) {
			const firstBlock = loadedBlocks[0];
			if (firstBlock.index === 0 && firstBlock.previousHash !== GENESIS_PREV) result[firstBlock.data.id] = {
				...result[firstBlock.data.id],
				linkOk: false
			};
		}
		setChecks(result);
		const latestMap = {};
		const verificationResults = await Promise.all(loadedBlocks.map(async (block) => {
			const { data: verificationData, error: verificationError } = await supabase.rpc("lookup_energy_verification", { search_record_id: block.data.id });
			if (verificationError) throw new Error(verificationError.message);
			return {
				recordId: block.data.id,
				data: verificationData
			};
		}));
		for (const item of verificationResults) {
			const verification = Array.isArray(item.data) ? item.data[0] : item.data;
			if (verification && (verification.decision === "approved" || verification.decision === "rejected")) latestMap[item.recordId] = {
				decision: verification.decision,
				created_at: verification.created_at ?? ""
			};
		}
		setLatestVerifications(latestMap);
	}, [user]);
	(0, import_react.useEffect)(() => {
		if (authLoading) return;
		let active = true;
		async function initialLoad() {
			try {
				await loadRecords();
			} catch (error) {
				if (active) toast.error("Gagal mengambil data pelanggan", { description: error instanceof Error ? error.message : "Terjadi kesalahan." });
			} finally {
				if (active) setLoading(false);
			}
		}
		initialLoad();
		return () => {
			active = false;
		};
	}, [authLoading, loadRecords]);
	const refresh = async () => {
		setRefreshing(true);
		try {
			await loadRecords();
			toast.success("Data berhasil diperbarui");
		} catch (error) {
			toast.error("Gagal memperbarui data", { description: error instanceof Error ? error.message : "Terjadi kesalahan." });
		} finally {
			setRefreshing(false);
		}
	};
	const total = blocks.reduce((sum, block) => sum + block.data.kwh, 0);
	const valid = blocks.filter((block) => {
		const check = checks[block.data.id];
		return check?.hashOk && check?.linkOk;
	}).length;
	const series = blocks.reduce((result, block) => {
		const existing = result.find((item) => item.period === block.data.period);
		if (existing) existing.kwh += block.data.kwh;
		else result.push({
			label: block.data.period,
			period: block.data.period,
			kwh: block.data.kwh
		});
		return result.sort((a, b) => a.period.localeCompare(b.period));
	}, []);
	const average = blocks.length ? total / blocks.length : 0;
	if (authLoading || loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingState, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProtectedRoute, {
		allowedRoles: ["customer"],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppLayout, {
			role: "user",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
					title: `Halo, ${customerName || "Pelanggan"}`,
					description: `Meter ${meterId} · Tarif ${tariff}`,
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: refresh,
						disabled: refreshing,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), refreshing ? "Memuat..." : "Refresh"]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Total konsumsi",
							value: formatKwh(Math.round(total)),
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Rata-rata / bulan",
							value: formatKwh(Math.round(average)),
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Catatan valid",
							value: valid,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5" }),
							tone: "success"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Perlu diperiksa",
							value: blocks.length - valid,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-5 w-5" }),
							tone: blocks.length - valid ? "danger" : "default"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnergyConsumptionChart, {
						title: "Penggunaan listrik bulanan",
						data: series
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnergyConsumptionChart, {
						title: "Perbandingan per bulan",
						data: series,
						type: "bar"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-3 font-semibold",
					children: "Riwayat pencatatan"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsumptionTable, {
					blocks,
					checks,
					latestVerifications
				})] })
			]
		})
	});
}
//#endregion
export { UserDashboard as component };
