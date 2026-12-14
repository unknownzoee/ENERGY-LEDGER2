import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./supabase-B5NS2vKN.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-WIGrqYDG.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as ShieldAlert, f as RefreshCw, s as ShieldCheck } from "../_libs/lucide-react.mjs";
import { a as LoadingState, o as PageHeader } from "./common-DkiIkXi3.mjs";
import { a as checkChain, n as GENESIS_PREV } from "./store-DGo1aODC.mjs";
import { t as AddConsumptionModal } from "./AddConsumptionModal-CyU34Zxv.mjs";
import { t as ConsumptionTable } from "./ConsumptionTable-DYAMaSKK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.records-45VdAHeB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RecordsPage() {
	const [blocks, setBlocks] = (0, import_react.useState)([]);
	const [checks, setChecks] = (0, import_react.useState)({});
	const [latestVerifications, setLatestVerifications] = (0, import_react.useState)({});
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [refreshing, setRefreshing] = (0, import_react.useState)(false);
	const loadRecords = (0, import_react.useCallback)(async () => {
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
          meter_id
        )
      `).order("block_index", { ascending: true });
		if (error) throw new Error(error.message);
		const loadedBlocks = (data ?? []).map((record) => {
			const normalizedDate = new Date(record.recorded_at).toISOString();
			const energyRecord = {
				id: record.id,
				customerId: record.customer_id,
				meterId: record.customer?.meter_id ?? "-",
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
			if (firstBlock.previousHash !== GENESIS_PREV) result[firstBlock.data.id] = {
				...result[firstBlock.data.id],
				linkOk: false
			};
		}
		setChecks(result);
		const { data: verificationData, error: verificationError } = await supabase.from("verifications").select("record_id, decision, created_at").order("created_at", { ascending: false });
		if (verificationError) throw new Error(`Gagal mengambil status verifikasi: ${verificationError.message}`);
		const verificationRows = verificationData ?? [];
		const latestMap = {};
		for (const item of verificationRows) if (!latestMap[item.record_id]) latestMap[item.record_id] = {
			decision: item.decision,
			created_at: item.created_at
		};
		setLatestVerifications(latestMap);
		return loadedBlocks;
	}, []);
	(0, import_react.useEffect)(() => {
		let active = true;
		async function initialLoad() {
			try {
				await loadRecords();
			} catch (error) {
				if (active) toast.error("Gagal mengambil data konsumsi", { description: error instanceof Error ? error.message : "Terjadi kesalahan." });
			} finally {
				if (active) setLoading(false);
			}
		}
		initialLoad();
		return () => {
			active = false;
		};
	}, [loadRecords]);
	const refresh = async () => {
		setRefreshing(true);
		try {
			await loadRecords();
			toast.success("Data konsumsi berhasil diperbarui");
		} catch (error) {
			toast.error("Gagal memperbarui data", { description: error instanceof Error ? error.message : "Terjadi kesalahan." });
		} finally {
			setRefreshing(false);
		}
	};
	const runCheck = async () => {
		try {
			const result = await checkChain(blocks);
			if (blocks.length > 0) {
				const firstBlock = blocks[0];
				if (firstBlock.previousHash !== GENESIS_PREV) result[firstBlock.data.id] = {
					...result[firstBlock.data.id],
					linkOk: false
				};
			}
			setChecks(result);
			const bad = Object.entries(result).filter(([, check]) => !check.hashOk || !check.linkOk);
			if (bad.length === 0) toast.success("Rantai utuh", {
				description: `${blocks.length} blok diperiksa. Semua hash cocok.`,
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" })
			});
			else {
				const details = bad.map(([id, check]) => {
					const problems = [];
					if (!check.hashOk) problems.push("Hash data tidak cocok");
					if (!check.linkOk) problems.push("Previous hash tidak cocok");
					return `${id}: ${problems.join(", ")}`;
				});
				toast.error(`${bad.length} blok bermasalah`, {
					description: details.join(" | "),
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4" })
				});
			}
		} catch (error) {
			toast.error("Gagal memeriksa integritas data", { description: error instanceof Error ? error.message : "Terjadi kesalahan." });
		}
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingState, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Data Konsumsi Energi",
			description: "Data konsumsi diambil langsung dari Supabase. Integritas hash dan keputusan verifikasi ditampilkan secara terpisah.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					onClick: refresh,
					disabled: refreshing,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), refreshing ? "Memuat..." : "Refresh"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					onClick: runCheck,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), "Periksa Rantai"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddConsumptionModal, {})
			] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 grid gap-3 sm:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: "Integritas Hash"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: "Memeriksa keaslian data dan hubungan antarblok SHA-256."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: "Status Verifikasi"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: "Menampilkan keputusan terbaru dari verifikator di Supabase."
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsumptionTable, {
			blocks,
			checks,
			latestVerifications,
			adminActions: true
		})
	] });
}
//#endregion
export { RecordsPage as component };
