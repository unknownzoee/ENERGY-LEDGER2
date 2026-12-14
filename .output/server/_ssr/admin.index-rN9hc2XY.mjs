import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as Card, t as Button } from "./button-WIGrqYDG.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { H as Activity, O as Database, T as Gauge, c as ShieldAlert, f as RefreshCw, r as Users, s as ShieldCheck } from "../_libs/lucide-react.mjs";
import { a as LoadingState, c as VerificationBadge, o as PageHeader, s as StatCard } from "./common-DkiIkXi3.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as formatDateTime, i as aggregateByPeriod, l as formatKwh, m as useLedger, s as customerOf, t as CUSTOMERS } from "./store-DGo1aODC.mjs";
import { t as EnergyConsumptionChart } from "./EnergyConsumptionChart-WIuMv4Yz.mjs";
import { t as AddConsumptionModal } from "./AddConsumptionModal-CyU34Zxv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.index-rN9hc2XY.js
var import_jsx_runtime = require_jsx_runtime();
function AdminDashboard() {
	const { ready, chain, statusOf, resetDemo } = useLedger();
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingState, {});
	const total = chain.reduce((s, b) => s + b.data.kwh, 0);
	const valid = chain.filter((b) => statusOf(b.data.id) === "valid").length;
	const invalid = chain.filter((b) => statusOf(b.data.id) === "invalid").length;
	const series = aggregateByPeriod(chain);
	const recent = [...chain].reverse().slice(0, 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Dashboard Admin",
			description: "Ringkasan ledger konsumsi listrik.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				onClick: async () => {
					await resetDemo();
					toast.success("Data demo diatur ulang");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), " Atur ulang demo"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddConsumptionModal, {})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Total pengguna",
					value: CUSTOMERS.length,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-5 w-5" }),
					hint: `${CUSTOMERS.length} meter listrik`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Total catatan",
					value: chain.length,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-5 w-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Total konsumsi",
					value: formatKwh(Math.round(total)),
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "h-5 w-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Data valid",
					value: valid,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5" }),
					tone: "success"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Perlu diperiksa",
					value: invalid,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-5 w-5" }),
					tone: invalid ? "danger" : "default",
					hint: "Hash tidak cocok / tautan rusak"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Panjang rantai",
					value: `${chain.length} blok`,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-5 w-5" }),
					tone: "warning"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnergyConsumptionChart, {
				title: "Tren konsumsi bulanan",
				data: series
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnergyConsumptionChart, {
				title: "Perbandingan antarperiode",
				data: series,
				type: "bar"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: "Aktivitas terbaru"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "link",
					size: "sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/admin/records",
						children: "Lihat semua"
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y",
				children: recent.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center justify-between gap-2 py-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/records/$id",
						params: { id: b.data.id },
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs",
								children: b.data.id
							}),
							" · ",
							customerOf(b.data.customerId)?.name,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-muted-foreground",
								children: formatDateTime(b.timestamp)
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums",
							children: formatKwh(b.data.kwh)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationBadge, { status: statusOf(b.data.id) })]
					})]
				}, b.data.id))
			})]
		})
	] });
}
//#endregion
export { AdminDashboard as component };
