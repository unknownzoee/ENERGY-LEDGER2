import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { i as TooltipTrigger, n as TooltipContent, t as Tooltip } from "./tooltip-0uxD0LRD.mjs";
import { n as Card, t as Button } from "./button-WIGrqYDG.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { I as Check, S as Inbox, a as TriangleAlert, c as ShieldAlert, k as Copy, s as ShieldCheck, v as LoaderCircle, x as Info } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/common-DkiIkXi3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function StatCard({ label, value, icon, hint, tone = "default" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "flex items-start gap-4 p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-lg", {
				default: "bg-secondary text-secondary-foreground",
				success: "bg-success-soft text-success",
				danger: "bg-destructive-soft text-destructive",
				warning: "bg-warning-soft text-warning"
			}[tone]),
			children: icon
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 truncate text-2xl font-semibold tracking-tight",
					children: value
				}),
				hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: hint
				})
			]
		})]
	});
}
function VerificationBadge({ status }) {
	const map = {
		valid: {
			cls: "bg-success-soft text-success",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }),
			label: "Valid"
		},
		invalid: {
			cls: "bg-destructive-soft text-destructive",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-3.5 w-3.5" }),
			label: "Tidak Valid"
		},
		notfound: {
			cls: "bg-muted text-muted-foreground",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5" }),
			label: "Tidak Ditemukan"
		},
		pending: {
			cls: "bg-muted text-muted-foreground",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }),
			label: "Memeriksa"
		}
	}[status];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium", map.cls),
		children: [map.icon, map.label]
	});
}
function CopyButton({ value, label = "Salin" }) {
	const [done, setDone] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "button",
			variant: "ghost",
			size: "icon",
			className: "h-7 w-7 shrink-0",
			"aria-label": label,
			onClick: async () => {
				try {
					await navigator.clipboard.writeText(value);
					setDone(true);
					toast.success("Disalin ke clipboard");
					setTimeout(() => setDone(false), 1500);
				} catch {
					toast.error("Gagal menyalin");
				}
			},
			children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" })
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, { children: label })] });
}
function HashText({ value, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-w-0 items-center gap-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
			className: cn("block min-w-0 truncate font-mono text-xs text-muted-foreground", className),
			title: value,
			children: value
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, {
			value,
			label: "Salin hash"
		})]
	});
}
function EmptyState({ title, description, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center justify-center gap-2 px-4 py-12 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground",
				children: icon ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, { className: "h-5 w-5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-medium",
				children: title
			}),
			description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-sm text-sm text-muted-foreground",
				children: description
			})
		]
	});
}
function LoadingState({ label = "Memuat data ledger…" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-center gap-2 py-20 text-muted-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin" }),
			" ",
			label
		]
	});
}
function DemoNotice({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex items-start gap-2 rounded-lg border border-warning/40 bg-warning-soft px-3 py-2 text-xs text-foreground", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-warning" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Data demonstrasi. Blockchain di sini adalah simulasi lokal di browser, bukan jaringan blockchain publik." })]
	});
}
function PageHeader({ title, description, actions }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-2xl font-semibold tracking-tight",
			children: title
		}), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted-foreground",
			children: description
		})] }), actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: actions
		})]
	});
}
//#endregion
export { LoadingState as a, VerificationBadge as c, HashText as i, DemoNotice as n, PageHeader as o, EmptyState as r, StatCard as s, CopyButton as t };
