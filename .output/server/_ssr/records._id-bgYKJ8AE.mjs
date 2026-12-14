import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./supabase-B5NS2vKN.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as Card, t as Button } from "./button-WIGrqYDG.mjs";
import { D as FileQuestionMark, V as ArrowLeft } from "../_libs/lucide-react.mjs";
import { a as LoadingState, c as VerificationBadge, r as EmptyState } from "./common-DkiIkXi3.mjs";
import { S as useRouter, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { f as sha256, n as GENESIS_PREV } from "./store-DGo1aODC.mjs";
import { t as Route } from "./records._id-BszuVa4o.mjs";
import { t as Navbar } from "./Navbar-Ba1nGNUV.mjs";
import { n as IntegrityStatusCard, t as BlockDetails } from "./BlockDetails-DILKHSkV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/records._id-bgYKJ8AE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RecordDetail() {
	const { id } = Route.useParams();
	const router = useRouter();
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [notFound, setNotFound] = (0, import_react.useState)(false);
	const [block, setBlock] = (0, import_react.useState)(null);
	const [check, setCheck] = (0, import_react.useState)(null);
	const [decision, setDecision] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let active = true;
		const loadRecord = async () => {
			setLoading(true);
			setError("");
			setNotFound(false);
			setBlock(null);
			setCheck(null);
			setDecision(null);
			try {
				const { data, error: lookupError } = await supabase.rpc("lookup_energy_record", { search_key: id });
				if (lookupError) throw lookupError;
				const record = data?.[0];
				if (!record) {
					if (active) setNotFound(true);
					return;
				}
				const normalizedTimestamp = new Date(record.recorded_at).toISOString();
				const energyRecord = {
					id: record.id,
					customerId: record.customer_id,
					meterId: record.meter_id,
					period: record.period,
					kwh: Number(record.kwh),
					recordedAt: normalizedTimestamp,
					verificationCode: record.verification_code
				};
				const loadedBlock = {
					index: record.block_index,
					timestamp: normalizedTimestamp,
					data: energyRecord,
					previousHash: record.previous_hash,
					hash: record.hash
				};
				const serialized = JSON.stringify([
					energyRecord.id,
					energyRecord.meterId,
					energyRecord.customerId,
					energyRecord.period,
					energyRecord.kwh,
					energyRecord.recordedAt,
					energyRecord.verificationCode
				]);
				const payload = `${loadedBlock.index}|${loadedBlock.timestamp}|${serialized}|${loadedBlock.previousHash}`;
				const recomputedHash = await sha256(payload);
				const hashOk = recomputedHash === loadedBlock.hash;
				const expectedPreviousHash = loadedBlock.index === 0 ? GENESIS_PREV : record.expected_previous_hash;
				const linkOk = loadedBlock.previousHash === expectedPreviousHash;
				const { data: verification, error: verificationError } = await supabase.rpc("lookup_energy_verification", { search_record_id: record.id });
				if (verificationError) throw verificationError;
				if (!active) return;
				setBlock(loadedBlock);
				setCheck({
					hashOk,
					linkOk,
					recomputedHash
				});
				setDecision(typeof verification === "string" ? verification : null);
			} catch (err) {
				console.error("Gagal mengambil detail catatan:", err);
				if (active) setError(err instanceof Error ? err.message : "Gagal mengambil detail catatan dari Supabase.");
			} finally {
				if (active) setLoading(false);
			}
		};
		loadRecord();
		return () => {
			active = false;
		};
	}, [id]);
	const verificationStatus = decision === "approved" ? "valid" : decision === "rejected" ? "invalid" : "pending";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-4xl space-y-6 px-4 py-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					size: "sm",
					onClick: () => router.history.back(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), "Kembali"]
				}),
				loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingState, {}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold text-destructive",
						children: "Gagal mengambil catatan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: error
					})]
				}),
				notFound && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileQuestionMark, { className: "h-5 w-5" }),
					title: "Catatan tidak ditemukan",
					description: `Tidak ada catatan dengan ID ${id} di Supabase.`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center pb-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/admin/records",
							children: "Ke daftar catatan"
						})
					})
				})] }),
				!loading && !error && block && check && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-2xl font-semibold tracking-tight",
								children: "Detail Catatan Konsumsi"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationBadge, { status: verificationStatus })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "space-y-3 p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-semibold",
								children: "Status Verifikasi Konsumsi"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationBadge, { status: verificationStatus }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-muted-foreground",
									children: decision === "approved" ? "Catatan telah disetujui oleh verifikator." : decision === "rejected" ? "Catatan telah ditolak oleh verifikator." : "Catatan belum memiliki keputusan verifikasi."
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IntegrityStatusCard, { check }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlockDetails, {
							block,
							check,
							publicView: true
						})
					]
				})
			]
		})]
	});
}
//#endregion
export { RecordDetail as component };
