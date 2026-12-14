import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as AuthProvider } from "./AuthProvider-BOg_acFN.mjs";
import { r as TooltipProvider } from "./tooltip-0uxD0LRD.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { S as useRouter, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, v as createFileRoute, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as LedgerProvider } from "./store-DGo1aODC.mjs";
import { t as Route$14 } from "./records._id-BszuVa4o.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as require_config } from "../_libs/dotenv.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/router-hh3Bpd6F.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
require_config();
var styles_default = "/assets/styles-Q7qsDiEj.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var rootComponentChecks = [
	{
		name: "QueryClientProvider",
		available: QueryClientProvider !== void 0
	},
	{
		name: "Outlet",
		available: Outlet !== void 0
	},
	{
		name: "Link",
		available: Link !== void 0
	},
	{
		name: "HeadContent",
		available: HeadContent !== void 0
	},
	{
		name: "Scripts",
		available: Scripts !== void 0
	},
	{
		name: "AuthProvider",
		available: AuthProvider !== void 0
	},
	{
		name: "LedgerProvider",
		available: LedgerProvider !== void 0
	},
	{
		name: "Toaster",
		available: Toaster$1 !== void 0
	},
	{
		name: "TooltipProvider",
		available: TooltipProvider !== void 0
	}
];
console.log("ENERGY LEDGER - COMPONENT DIAGNOSTICS");
console.table(rootComponentChecks);
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you are looking for does not exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		const errorMessage = error instanceof Error ? error.message : String(error);
		console.error("ENERGY LEDGER - ROOT ERROR");
		console.error("Error message:", errorMessage);
		console.error("Full error:", error);
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page did not load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong. Please try again or return to the homepage."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$13 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Energy Ledger" },
			{
				name: "description",
				content: "Pencatatan dan verifikasi konsumsi listrik dengan simulasi blockchain."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: "@Lovable"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Sora:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "id",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$13.useRouteContext();
	(0, import_react.useEffect)(() => {
		console.log("ENERGY LEDGER ROOT INITIALIZED");
		console.log("QueryClient:", queryClient);
		console.log("AuthProvider:", typeof AuthProvider);
		console.log("LedgerProvider:", typeof LedgerProvider);
		console.log("TooltipProvider:", typeof TooltipProvider);
		console.log("Toaster:", typeof Toaster$1);
	}, [queryClient]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LedgerProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TooltipProvider, {
			delayDuration: 200,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
				richColors: true,
				position: "top-right"
			})]
		}) }) })
	});
}
var $$splitComponentImporter$11 = () => import("./routes-7zVnIqN9.mjs");
var Route$12 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Energy Ledger — Catatan Konsumsi Listrik Terverifikasi" },
		{
			name: "description",
			content: "Pantau, catat, dan verifikasi data konsumsi listrik dengan simulasi blockchain berbasis hash SHA-256."
		},
		{
			property: "og:title",
			content: "Energy Ledger — Catatan Konsumsi Listrik Terverifikasi"
		},
		{
			property: "og:description",
			content: "Transparansi dan integritas data konsumsi listrik dengan simulasi blockchain."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./admin-BrRExBnX.mjs");
var Route$11 = createFileRoute("/admin")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./ai-BLalhhBr.mjs");
var Route$10 = createFileRoute("/ai")({
	head: () => ({ meta: [{ title: "Energy AI Assistant — Energy Ledger" }, {
		name: "description",
		content: "AI untuk analisis konsumsi listrik dan integritas blockchain Energy Ledger."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./login-Srbq2Z9m.mjs");
var Route$9 = createFileRoute("/login")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./register-CHu-r2oy.mjs");
var Route$8 = createFileRoute("/register")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./update-password-bjHlOJpN.mjs");
var Route$7 = createFileRoute("/update-password")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./user-BhtaTiMs.mjs");
var Route$6 = createFileRoute("/user")({
	head: () => ({ meta: [{ title: "Dashboard Pelanggan — Energy Ledger" }, {
		name: "description",
		content: "Ringkasan konsumsi listrik, grafik penggunaan, dan status verifikasi catatan Anda."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./verifikator-bMwcXcLu.mjs");
var Route$5 = createFileRoute("/verifikator")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./verify-CQhrUebq.mjs");
var Route$4 = createFileRoute("/verify")({
	head: () => ({ meta: [
		{ title: "Verifikasi Data Konsumsi — Energy Ledger" },
		{
			name: "description",
			content: "Periksa keaslian catatan konsumsi listrik."
		},
		{
			property: "og:title",
			content: "Verifikasi Data Konsumsi — Energy Ledger"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./admin.index-rN9hc2XY.mjs");
var Route$3 = createFileRoute("/admin/")({
	head: () => ({ meta: [
		{ title: "Dashboard Admin — Energy Ledger" },
		{
			name: "description",
			content: "Statistik konsumsi energi, catatan terverifikasi, dan aktivitas terbaru."
		},
		{
			property: "og:title",
			content: "Dashboard Admin — Energy Ledger"
		},
		{
			property: "og:description",
			content: "Kelola dan pantau ledger konsumsi listrik."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./admin.customers-BsUB19df.mjs");
var Route$2 = createFileRoute("/admin/customers")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./admin.records-45VdAHeB.mjs");
var Route$1 = createFileRoute("/admin/records")({
	head: () => ({ meta: [{ title: "Data Konsumsi Energi — Energy Ledger" }, {
		name: "description",
		content: "Daftar catatan konsumsi energi dari Supabase."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var MODELS = ["gemini-3.8-flash", "gemini-3.5-flash-lite"];
var SYSTEM_INSTRUCTION = `
Kamu adalah Energy AI Assistant pada website Energy Ledger.

KONTEKS APLIKASI:
Energy Ledger adalah aplikasi demo pencatatan konsumsi listrik menggunakan
konsep blockchain. Data pelanggan dan catatan konsumsi dikirim oleh aplikasi.

TUGAS:
1. Menjawab pertanyaan tentang konsumsi listrik.
2. Menganalisis total dan rata-rata konsumsi kWh.
3. Membandingkan konsumsi antarperiode.
4. Memberikan rekomendasi penghematan listrik.
5. Menjelaskan status valid atau invalid pada blockchain.
6. Membantu admin memahami kemungkinan manipulasi data.

ATURAN:
- Selalu gunakan bahasa Indonesia.
- Jawab dengan ramah, jelas, dan terstruktur.
- Gunakan data yang diberikan aplikasi sebagai sumber analisis.
- Jangan mengarang data konsumsi, tarif, tagihan, atau status blockchain.
- Jika tarif rupiah per kWh tidak tersedia, jangan mengarang nominal tagihan.
- Jika status blockchain pending, jangan menyebutnya valid atau invalid.
- Jelaskan bahwa blockchain pada aplikasi ini merupakan simulasi demo,
  bukan bukti bahwa data sudah tersimpan pada blockchain publik.
- Berikan saran yang praktis dan mudah dilakukan.
`;
var Route = createFileRoute("/api/chat")({ server: { handlers: { POST: async ({ request }) => {
	try {
		const apiKey = processModule.env["GEMINI_API_KEY"];
		if (!apiKey) return Response.json({
			success: false,
			error: "GEMINI_API_KEY tidak ditemukan. Periksa file .env."
		}, { status: 500 });
		const body = await request.json();
		const message = body?.message;
		const context = body?.context ?? {};
		if (typeof message !== "string" || !message.trim() || message.length > 4e3) return Response.json({
			success: false,
			error: "Pesan harus diisi dan maksimal 4000 karakter."
		}, { status: 400 });
		const contextText = JSON.stringify(context);
		if (contextText.length > 3e4) return Response.json({
			success: false,
			error: "Data analisis terlalu besar untuk dikirim."
		}, { status: 413 });
		const prompt = `
DATA ENERGY LEDGER DARI APLIKASI:
${contextText}

PERTANYAAN PENGGUNA:
${message.trim()}

Jawab berdasarkan pertanyaan dan data aplikasi di atas.
Jika data tidak tersedia, katakan dengan jujur.
`;
		let lastError = "Gemini belum memberikan jawaban.";
		for (const model of MODELS) {
			const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"x-goog-api-key": apiKey
				},
				body: JSON.stringify({
					systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
					contents: [{
						role: "user",
						parts: [{ text: prompt }]
					}],
					generationConfig: {
						temperature: .7,
						maxOutputTokens: 2048
					}
				}),
				signal: AbortSignal.timeout(6e4)
			});
			const result = await response.json();
			if (response.ok) {
				const reply = result?.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("").trim();
				if (reply) return Response.json({
					success: true,
					reply,
					model
				});
				lastError = "Gemini tidak memberikan jawaban.";
				continue;
			}
			const apiMessage = result?.error?.message || `Gemini API mengalami kesalahan (${response.status}).`;
			lastError = apiMessage;
			console.error(`Gemini ${model} Error:`, result);
			if (![
				404,
				429,
				500,
				502,
				503,
				504
			].includes(response.status)) return Response.json({
				success: false,
				error: apiMessage
			}, { status: response.status });
		}
		return Response.json({
			success: false,
			error: `Semua model Gemini gagal merespons. Detail: ${lastError}`
		}, { status: 503 });
	} catch (error) {
		console.error("========== GEMINI SERVER ERROR ==========");
		console.error(error);
		return Response.json({
			success: false,
			error: error instanceof Error ? error.message : "Terjadi kesalahan pada server AI."
		}, { status: 500 });
	}
} } } });
var IndexRoute = Route$12.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$13
});
var AdminRoute = Route$11.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$13
});
var AiRoute = Route$10.update({
	id: "/ai",
	path: "/ai",
	getParentRoute: () => Route$13
});
var LoginRoute = Route$9.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$13
});
var RegisterRoute = Route$8.update({
	id: "/register",
	path: "/register",
	getParentRoute: () => Route$13
});
var UpdatePasswordRoute = Route$7.update({
	id: "/update-password",
	path: "/update-password",
	getParentRoute: () => Route$13
});
var UserRoute = Route$6.update({
	id: "/user",
	path: "/user",
	getParentRoute: () => Route$13
});
var VerifikatorRoute = Route$5.update({
	id: "/verifikator",
	path: "/verifikator",
	getParentRoute: () => Route$13
});
var VerifyRoute = Route$4.update({
	id: "/verify",
	path: "/verify",
	getParentRoute: () => Route$13
});
var AdminIndexRoute = Route$3.update({
	id: "/",
	path: "/",
	getParentRoute: () => AdminRoute
});
var AdminCustomersRoute = Route$2.update({
	id: "/customers",
	path: "/customers",
	getParentRoute: () => AdminRoute
});
var AdminRecordsRoute = Route$1.update({
	id: "/records",
	path: "/records",
	getParentRoute: () => AdminRoute
});
var ApiChatRoute = Route.update({
	id: "/api/chat",
	path: "/api/chat",
	getParentRoute: () => Route$13
});
var RecordsIdRoute = Route$14.update({
	id: "/records/$id",
	path: "/records/$id",
	getParentRoute: () => Route$13
});
var AdminRouteChildren = {
	AdminCustomersRoute,
	AdminRecordsRoute,
	AdminIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AdminRoute: AdminRoute._addFileChildren(AdminRouteChildren),
	AiRoute,
	LoginRoute,
	RegisterRoute,
	UpdatePasswordRoute,
	UserRoute,
	VerifikatorRoute,
	VerifyRoute,
	ApiChatRoute,
	RecordsIdRoute
};
var routeTree = Route$13._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
