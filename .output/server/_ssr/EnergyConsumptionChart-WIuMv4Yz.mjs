import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as Card } from "./button-WIGrqYDG.mjs";
import { r as EmptyState } from "./common-DkiIkXi3.mjs";
import { a as Area, c as ResponsiveContainer, i as XAxis, l as Tooltip, n as BarChart, o as CartesianGrid, r as YAxis, s as Bar, t as AreaChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/EnergyConsumptionChart-WIuMv4Yz.js
var import_jsx_runtime = require_jsx_runtime();
var tooltipStyle = {
	background: "var(--popover)",
	border: "1px solid var(--border)",
	borderRadius: 8,
	fontSize: 12
};
function EnergyConsumptionChart({ data, title, type = "line" }) {
	const chartData = data.map((point) => ({
		...point,
		label: point.label ?? point.period ?? ""
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-4 text-sm font-medium",
			children: title
		}), chartData.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "Belum ada data grafik" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-64 w-full",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
				width: "100%",
				height: "100%",
				children: type === "line" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
					data: chartData,
					margin: {
						left: -16,
						right: 8,
						top: 4
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
							id: "kwhFill",
							x1: "0",
							y1: "0",
							x2: "0",
							y2: "1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "var(--chart-1)",
								stopOpacity: .35
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "var(--chart-1)",
								stopOpacity: 0
							})]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
							stroke: "var(--border)",
							vertical: false
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
							dataKey: "label",
							tick: {
								fontSize: 11,
								fill: "var(--muted-foreground)"
							},
							tickLine: false,
							axisLine: false,
							interval: "preserveStartEnd"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
							tick: {
								fontSize: 11,
								fill: "var(--muted-foreground)"
							},
							tickLine: false,
							axisLine: false
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							contentStyle: tooltipStyle,
							formatter: (value) => [`${value} kWh`, "Konsumsi"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
							type: "monotone",
							dataKey: "kwh",
							stroke: "var(--chart-1)",
							strokeWidth: 2,
							fill: "url(#kwhFill)"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
					data: chartData,
					margin: {
						left: -16,
						right: 8,
						top: 4
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
							stroke: "var(--border)",
							vertical: false
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
							dataKey: "label",
							tick: {
								fontSize: 11,
								fill: "var(--muted-foreground)"
							},
							tickLine: false,
							axisLine: false,
							interval: "preserveStartEnd"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
							tick: {
								fontSize: 11,
								fill: "var(--muted-foreground)"
							},
							tickLine: false,
							axisLine: false
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							contentStyle: tooltipStyle,
							cursor: { fill: "var(--muted)" },
							formatter: (value) => [`${value} kWh`, "Konsumsi"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
							dataKey: "kwh",
							fill: "var(--chart-2)",
							radius: [
								6,
								6,
								0,
								0
							]
						})
					]
				})
			})
		})]
	});
}
//#endregion
export { EnergyConsumptionChart as t };
