import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as Card, t as Button } from "./button-WIGrqYDG.mjs";
import { B as ArrowRight, E as FingerprintPattern, L as ChartColumn, T as Gauge, d as ScanSearch, s as ShieldCheck, y as Link2, z as Blocks } from "../_libs/lucide-react.mjs";
import { n as DemoNotice } from "./common-DkiIkXi3.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Navbar } from "./Navbar-Ba1nGNUV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-7zVnIqN9.js
var import_jsx_runtime = require_jsx_runtime();
var hero_chain_default = "/assets/hero-chain-CXUk33KT.jpg";
var FEATURES = [
	{
		icon: Gauge,
		title: "Pencatatan konsumsi",
		text: "Setiap pembacaan meter dicatat dengan periode, nilai kWh, dan timestamp."
	},
	{
		icon: FingerprintPattern,
		title: "Hash SHA-256",
		text: "Setiap catatan menghasilkan sidik jari unik melalui Web Crypto API."
	},
	{
		icon: Link2,
		title: "Rantai blok",
		text: "Setiap blok menyimpan hash blok sebelumnya sehingga perubahan mudah terdeteksi."
	},
	{
		icon: ScanSearch,
		title: "Verifikasi publik",
		text: "Siapa pun dapat memeriksa catatan dengan kode verifikasi atau transaction hash."
	},
	{
		icon: ChartColumn,
		title: "Analitik energi",
		text: "Grafik tren dan perbandingan konsumsi untuk admin dan pelanggan."
	},
	{
		icon: ShieldCheck,
		title: "Deteksi perubahan",
		text: "Simulasikan manipulasi data dan lihat sistem menandainya sebagai tidak valid."
	}
];
var STEPS = [
	"Meter dibaca & dicatat",
	"Data di-hash SHA-256",
	"Blok ditautkan ke blok sebelumnya",
	"Publik memverifikasi kapan saja"
];
function Landing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative overflow-hidden bg-navy text-navy-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: hero_chain_default,
						alt: "",
						width: 1600,
						height: 912,
						className: "absolute inset-0 h-full w-full object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-hero-overlay" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto max-w-7xl px-4 py-24 md:py-36",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2 rounded-full border border-primary/40 px-3 py-1 text-xs text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Blocks, { className: "h-3.5 w-3.5" }), "Simulasi blockchain lokal"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl",
								children: [
									"Data konsumsi listrik yang",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-primary",
										children: "dapat diverifikasi"
									}),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-xl text-navy-muted md:text-lg",
								children: "Energy Ledger mencatat setiap pembacaan meter ke dalam rantai blok ber-hash, sehingga perubahan data langsung terdeteksi."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									className: "shadow-glow",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/admin",
										children: ["Buka Dashboard", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									variant: "secondary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/verify",
										children: "Verifikasi Catatan"
									})
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-7xl px-4 py-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-3xl font-semibold tracking-tight",
						children: "Mengapa blockchain untuk energi?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-muted-foreground",
						children: "Catatan yang tertaut secara kriptografis membuat riwayat konsumsi transparan dan sulit diubah diam-diam."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
						children: FEATURES.map((feature) => {
							const FeatureIcon = feature.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureIcon, { className: "h-5 w-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-4 font-semibold",
										children: feature.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: feature.text
									})
								]
							}, feature.title);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-y bg-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-7xl px-4 py-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-3xl font-semibold tracking-tight",
							children: "Cara kerja"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "mt-10 grid gap-6 md:grid-cols-4",
							children: STEPS.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-sm text-primary",
										children: ["0", index + 1]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2 h-px bg-border" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 font-medium",
										children: step
									})
								]
							}, step))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoNotice, { className: "mt-10 max-w-2xl" })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-7xl px-4 py-20 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-3xl font-semibold tracking-tight",
						children: "Coba sekarang"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted-foreground",
						children: "Gunakan kode demo seperti yang tertera di dashboard untuk memverifikasi catatan."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap justify-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/verify",
								children: "Verifikasi Data"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/user",
								children: "Dashboard Pelanggan"
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t py-6 text-center text-xs text-muted-foreground",
				children: "Energy Ledger · Demo dengan data fiktif"
			})
		]
	});
}
//#endregion
export { Landing as component };
