import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-WIGrqYDG.mjs";
import { g as Menu, n as X, t as Zap } from "../_libs/lucide-react.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Navbar-Ba1nGNUV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function WalletConnect() {
	const [address, setAddress] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	async function connectWallet() {
		setError("");
		setLoading(true);
		try {
			const provider = window.phantom?.solana;
			if (!provider?.isPhantom) {
				window.open("https://phantom.com/download", "_blank");
				setError("Phantom belum terdeteksi. Instal ekstensi Phantom dahulu.");
				return;
			}
			const response = await provider.connect();
			setAddress(response.publicKey.toString());
		} catch (err) {
			setError(err instanceof Error ? err.message : "Koneksi wallet gagal.");
		} finally {
			setLoading(false);
		}
	}
	async function disconnectWallet() {
		try {
			await (window.phantom?.solana)?.disconnect();
			setAddress("");
			setError("");
		} catch {
			setError("Gagal memutuskan koneksi wallet.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-start gap-1",
		children: [address ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: disconnectWallet,
			className: "rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700",
			children: [
				address.slice(0, 4),
				"...",
				address.slice(-4),
				" · Disconnect"
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: connectWallet,
			disabled: loading,
			className: "rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50",
			children: loading ? "Menghubungkan..." : "Connect Phantom"
		}), error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "max-w-64 text-xs text-red-500",
			children: error
		})]
	});
}
var LINKS = [
	{
		to: "/verify",
		label: "Verifikasi"
	},
	{
		to: "/user",
		label: "Dashboard Pelanggan"
	},
	{
		to: "/admin",
		label: "Admin"
	}
];
function Navbar() {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-30 border-b border-navy-foreground/10 bg-navy text-navy-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-7xl items-center justify-between px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-2 font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-4 w-4" })
					}), "Energy Ledger"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden items-center gap-6 text-sm md:flex",
					children: [
						LINKS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: l.to,
							className: "text-navy-muted transition-colors hover:text-navy-foreground",
							activeProps: { className: "text-navy-foreground" },
							children: l.label
						}, l.to)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletConnect, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/verify",
								children: "Cek Data"
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "md:hidden",
					onClick: () => setOpen(!open),
					"aria-label": "Menu",
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "flex flex-col gap-1 border-t border-navy-foreground/10 px-4 py-3 md:hidden",
			children: LINKS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: l.to,
				onClick: () => setOpen(false),
				className: "rounded-md px-2 py-2 text-navy-muted hover:text-navy-foreground",
				children: l.label
			}, l.to))
		})]
	});
}
//#endregion
export { Navbar as t };
