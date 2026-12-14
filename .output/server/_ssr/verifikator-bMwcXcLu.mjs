import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { A as Clock3, B as ArrowRight, a as TriangleAlert, j as CircleCheck, s as ShieldCheck } from "../_libs/lucide-react.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as AppLayout } from "./AppLayout-DKTOb0yU.mjs";
import { t as ProtectedRoute } from "./ProtectedRoute-YIy1ps5O.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/verifikator-bMwcXcLu.js
var import_jsx_runtime = require_jsx_runtime();
function VerifikatorPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProtectedRoute, {
		allowedRoles: ["verifikator"],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppLayout, {
			role: "verifikator",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-7 w-7 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-bold tracking-tight",
							children: "Dashboard Verifikator"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "Periksa integritas data konsumsi listrik dan bukti transaksi blockchain Solana."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryCard, {
								title: "Menunggu Verifikasi",
								value: "—",
								description: "Data yang belum diperiksa",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryCard, {
								title: "Data Terverifikasi",
								value: "—",
								description: "Data yang telah disetujui",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryCard, {
								title: "Perlu Pemeriksaan",
								value: "—",
								description: "Data yang bermasalah",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "rounded-xl border bg-card p-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-semibold",
								children: "Pemeriksaan Data Konsumsi"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: "Buka halaman pemeriksaan untuk melihat data dan memeriksa integritas hash."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/verify",
								className: "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90",
								children: ["Periksa Data", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-lg border border-dashed p-5 text-sm text-muted-foreground",
						children: "Informasi transaksi Solana, riwayat persetujuan, dan hasil verifikasi akan ditampilkan di sini setelah integrasi backend dan blockchain selesai."
					})
				]
			})
		})
	});
}
function SummaryCard({ title, value, description, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border bg-card p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-muted-foreground",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-primary",
					children: icon
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-3xl font-bold",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted-foreground",
				children: description
			})
		]
	});
}
//#endregion
export { VerifikatorPage as component };
