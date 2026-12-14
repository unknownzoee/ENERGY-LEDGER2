import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as AppLayout } from "./AppLayout-DKTOb0yU.mjs";
import { l as formatKwh, m as useLedger, s as customerOf, t as CUSTOMERS, u as formatPeriod } from "./store-DGo1aODC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai-BLalhhBr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MODES = [
	{
		id: "assistant",
		title: "AI Assistant",
		description: "Konsultasi energi dan listrik"
	},
	{
		id: "analysis",
		title: "Analisis Konsumsi",
		description: "Analisis data penggunaan listrik"
	},
	{
		id: "saving",
		title: "Rekomendasi Hemat",
		description: "Saran penghematan berdasarkan data"
	},
	{
		id: "blockchain",
		title: "Blockchain Analyzer",
		description: "Analisis integritas catatan"
	}
];
var QUICK_PROMPTS = {
	assistant: [
		"Bagaimana cara menghemat listrik?",
		"Apa itu blockchain energi?",
		"Apa manfaat Energy Ledger?"
	],
	analysis: [
		"Analisis konsumsi listrik saya.",
		"Berapa rata-rata konsumsi per bulan?",
		"Bagaimana perubahan konsumsi saya?"
	],
	saving: [
		"Berikan rekomendasi penghematan listrik.",
		"Peralatan apa yang sebaiknya saya hemat?",
		"Bagaimana mengurangi konsumsi bulanan?"
	],
	blockchain: [
		"Periksa kondisi blockchain saya.",
		"Apakah ada catatan yang tidak valid?",
		"Jelaskan cara kerja hash blockchain."
	]
};
function AIPage() {
	const { ready, chain, statusOf } = useLedger();
	const [customerId, setCustomerId] = (0, import_react.useState)(CUSTOMERS[0].id);
	const [mode, setMode] = (0, import_react.useState)("assistant");
	const [message, setMessage] = (0, import_react.useState)("");
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const customer = customerOf(customerId) ?? CUSTOMERS[0];
	const customerBlocks = chain.filter((block) => block.data.customerId === customerId).sort((a, b) => a.data.period.localeCompare(b.data.period));
	const totalKwh = customerBlocks.reduce((total, block) => total + block.data.kwh, 0);
	const averageKwh = customerBlocks.length ? totalKwh / customerBlocks.length : 0;
	const validCount = customerBlocks.filter((block) => statusOf(block.data.id) === "valid").length;
	const invalidCount = customerBlocks.filter((block) => statusOf(block.data.id) === "invalid").length;
	const pendingCount = customerBlocks.filter((block) => statusOf(block.data.id) === "pending").length;
	const allInvalid = chain.filter((block) => statusOf(block.data.id) === "invalid").length;
	const previous = customerBlocks.at(-2);
	const latest = customerBlocks.at(-1);
	const changePercent = previous && latest && previous.data.kwh !== 0 ? (latest.data.kwh - previous.data.kwh) / previous.data.kwh * 100 : null;
	const context = {
		application: "Energy Ledger",
		mode,
		modeLabel: MODES.find((item) => item.id === mode)?.title,
		customer: {
			id: customer.id,
			name: customer.name,
			meterId: customer.meterId,
			tariff: customer.tariff
		},
		consumptionSummary: {
			totalKwh: Number(totalKwh.toFixed(2)),
			averageKwhPerMonth: Number(averageKwh.toFixed(2)),
			recordCount: customerBlocks.length,
			latestPeriod: latest?.data.period ?? null,
			latestKwh: latest?.data.kwh ?? null,
			previousPeriod: previous?.data.period ?? null,
			previousKwh: previous?.data.kwh ?? null,
			changePercent: changePercent === null ? null : Number(changePercent.toFixed(2))
		},
		blockchainSummary: {
			totalCustomerRecords: customerBlocks.length,
			validRecords: validCount,
			invalidRecords: invalidCount,
			pendingRecords: pendingCount,
			totalApplicationBlocks: chain.length,
			invalidBlocksAcrossApplication: allInvalid,
			note: "Blockchain ini merupakan simulasi demo berbasis aplikasi."
		},
		monthlyRecords: customerBlocks.map((block) => ({
			id: block.data.id,
			period: block.data.period,
			periodLabel: formatPeriod(block.data.period),
			kwh: block.data.kwh,
			verificationCode: block.data.verificationCode,
			integrityStatus: statusOf(block.data.id),
			blockIndex: block.index
		}))
	};
	async function sendMessage(text) {
		const question = text.trim();
		if (!question || loading || !ready) return;
		setError("");
		setMessage("");
		setMessages((old) => [...old, {
			role: "user",
			content: question
		}]);
		setLoading(true);
		try {
			const response = await fetch("/api/chat", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					message: question,
					context
				})
			});
			const data = await response.json();
			if (!response.ok || !data.success) throw new Error(data.error || "AI gagal memberikan jawaban.");
			setMessages((old) => [...old, {
				role: "assistant",
				content: data.reply
			}]);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Tidak dapat menghubungi server AI.");
		} finally {
			setLoading(false);
		}
	}
	function handleSubmit(event) {
		event.preventDefault();
		sendMessage(message);
	}
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppLayout, {
		role: "user",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-8 text-center text-muted-foreground",
			children: "Memuat data Energy Ledger..."
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppLayout, {
		role: "user",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold tracking-tight",
					children: "Energy AI Assistant"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Asisten pintar untuk menganalisis konsumsi listrik dan integritas blockchain Energy Ledger."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-2 block text-sm font-medium",
							children: "Pilih pelanggan untuk dianalisis"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: customerId,
							onChange: (event) => setCustomerId(event.target.value),
							className: "w-full rounded-lg border bg-background px-3 py-2 text-sm",
							children: CUSTOMERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: item.id,
								children: [
									item.name,
									" — ",
									item.id
								]
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Total konsumsi",
									value: formatKwh(totalKwh)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Rata-rata bulanan",
									value: formatKwh(averageKwh)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Catatan valid",
									value: `${validCount} catatan`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Catatan bermasalah",
									value: `${invalidCount} invalid`
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-xs text-muted-foreground",
							children: [
								"Meter: ",
								customer.meterId,
								" · Tarif: ",
								customer.tariff
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-3 font-semibold",
					children: "Pilih kemampuan AI"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
					children: MODES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setMode(item.id),
						className: `rounded-xl border p-4 text-left transition ${mode === item.id ? "border-primary bg-primary/5 ring-1 ring-primary" : "bg-card hover:bg-muted/50"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-semibold",
							children: item.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-xs text-muted-foreground",
							children: item.description
						})]
					}, item.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "overflow-hidden rounded-xl border bg-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-b p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-semibold",
								children: MODES.find((item) => item.id === mode)?.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "AI menggunakan ringkasan data pelanggan yang dipilih."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-h-72 space-y-4 p-4",
							children: [
								messages.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-semibold",
										children: "Halo! Saya Energy AI."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mx-auto mt-2 max-w-md text-sm text-muted-foreground",
										children: "Saya siap membantu menganalisis data konsumsi listrik, memberikan rekomendasi penghematan, dan memeriksa integritas catatan blockchain."
									})]
								}),
								messages.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `flex ${item.role === "user" ? "justify-end" : "justify-start"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm ${item.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`,
										children: item.content
									})
								}, `${index}-${item.role}`)),
								loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-xl bg-muted p-3 text-sm text-muted-foreground",
									children: "Energy AI sedang menganalisis data..."
								}),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Terjadi kesalahan:" }),
										" ",
										error
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-3 flex flex-wrap gap-2",
								children: QUICK_PROMPTS[mode].map((prompt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: loading,
									onClick: () => void sendMessage(prompt),
									className: "rounded-full border px-3 py-2 text-xs transition hover:bg-muted disabled:opacity-50",
									children: prompt
								}, prompt))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSubmit,
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: message,
									onChange: (event) => setMessage(event.target.value),
									placeholder: "Tulis pertanyaan tentang energi...",
									maxLength: 4e3,
									disabled: loading,
									className: "min-w-0 flex-1 rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: loading || !message.trim(),
									className: "rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50",
									children: loading ? "..." : "Kirim"
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-semibold",
							children: "Status Blockchain"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "Ringkasan integritas data pelanggan yang sedang dipilih."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Valid",
									value: String(validCount)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Invalid",
									value: String(invalidCount)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Pending",
									value: String(pendingCount)
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xs text-muted-foreground",
							children: "AI menerima status verifikasi dari fungsi statusOf() pada aplikasi. AI tidak menghitung ulang hash blockchain."
						})
					]
				})
			]
		})
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border bg-background p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-lg font-semibold",
			children: value
		})]
	});
}
//#endregion
export { AIPage as component };
