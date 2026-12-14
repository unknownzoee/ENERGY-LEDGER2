import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as Card } from "./button-WIGrqYDG.mjs";
import { c as ShieldAlert, s as ShieldCheck, y as Link2 } from "../_libs/lucide-react.mjs";
import { i as HashText, t as CopyButton } from "./common-DkiIkXi3.mjs";
import { c as formatDateTime, l as formatKwh, p as txHash, u as formatPeriod } from "./store-DGo1aODC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/BlockDetails-DILKHSkV.js
var import_jsx_runtime = require_jsx_runtime();
function IntegrityStatusCard({ check }) {
	const ok = check ? check.hashOk && check.linkOk : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: cn("p-5", ok === false ? "border-destructive/40 bg-destructive-soft" : ok ? "border-success/40 bg-success-soft" : ""),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3",
			children: [ok === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-6 w-6 shrink-0 text-destructive" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-6 w-6 shrink-0 text-success" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: ok === void 0 ? "Memeriksa integritas…" : ok ? "Integritas hash terjaga" : "Terdeteksi perubahan data"
					}),
					check && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "space-y-0.5 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Hash data cocok: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
							className: check.hashOk ? "text-success" : "text-destructive",
							children: check.hashOk ? "Ya" : "Tidak"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Tautan ke blok sebelumnya: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
							className: check.linkOk ? "text-success" : "text-destructive",
							children: check.linkOk ? "Utuh" : "Terputus"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "pt-1 text-xs text-muted-foreground",
						children: "Hash yang cocok hanya menunjukkan data sama dengan yang dicatat, bukan membuktikan bahwa angka konsumsi berasal dari meter yang akurat."
					})
				]
			})]
		})
	});
}
function Row({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-1 border-b py-3 last:border-0 sm:grid-cols-[180px_1fr] sm:gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-sm text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "min-w-0 text-sm",
			children
		})]
	});
}
function BlockDetails({ block, check, publicView = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-2 flex items-center gap-2 text-sm font-medium",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-4 w-4 text-primary" }),
				" Blok #",
				block.index
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "ID Catatan",
				children: block.data.id
			}),
			!publicView && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "ID Meter",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono",
					children: block.data.meterId
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Periode",
				children: formatPeriod(block.data.period)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Row, {
				label: "Konsumsi energi",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold",
					children: formatKwh(block.data.kwh)
				}), block.tamperedOriginalKwh !== void 0 && !publicView && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "ml-2 text-xs text-destructive",
					children: [
						"(diubah dari ",
						formatKwh(block.tamperedOriginalKwh),
						" — simulasi)"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Timestamp",
				children: formatDateTime(block.timestamp)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Kode verifikasi",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1 font-mono",
					children: [block.data.verificationCode, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, {
						value: block.data.verificationCode,
						label: "Salin kode"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Transaction hash",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HashText, { value: txHash(block) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Previous hash",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HashText, { value: block.previousHash })
			}),
			check && !check.hashOk && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				label: "Hash dihitung ulang",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HashText, {
					value: check.recomputedHash,
					className: "text-destructive"
				})
			})
		] })]
	});
}
//#endregion
export { IntegrityStatusCard as n, BlockDetails as t };
