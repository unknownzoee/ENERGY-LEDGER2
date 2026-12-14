import { o as __toESM } from "../_runtime.mjs";
import { i as TransactionInstruction, n as PublicKey, r as Transaction, t as Connection } from "../_libs/@solana/web3.js.mjs";
import { t as supabase } from "./supabase-B5NS2vKN.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as useAuth } from "./AuthProvider-BOg_acFN.mjs";
import { n as Card, t as Button } from "./button-WIGrqYDG.mjs";
import { d as ScanSearch, s as ShieldCheck, u as SearchX, w as History } from "../_libs/lucide-react.mjs";
import { a as LoadingState, c as VerificationBadge, r as EmptyState } from "./common-DkiIkXi3.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { f as sha256, n as GENESIS_PREV } from "./store-DGo1aODC.mjs";
import { t as Navbar } from "./Navbar-Ba1nGNUV.mjs";
import { n as IntegrityStatusCard, t as BlockDetails } from "./BlockDetails-DILKHSkV.mjs";
import { Buffer } from "node:buffer";
//#region node_modules/.nitro/vite/services/ssr/assets/verify-CQhrUebq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DEVNET_RPC = "https://devnet.helius-rpc.com/?api-key=ccbc3b6c-8d26-4b69-ab0d-dedb9379d63b";
var MEMO_PROGRAM_ID = new PublicKey("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr");
var EXPLORER_URL = "https://explorer.solana.com/tx/";
function getErrorMessage(err) {
	if (typeof err === "object" && err !== null && "message" in err) {
		const error = err;
		return [
			error.message,
			error.code ? `Kode: ${error.code}` : "",
			error.details ? `Detail: ${error.details}` : "",
			error.hint ? `Petunjuk: ${error.hint}` : ""
		].filter(Boolean).join("\n");
	}
	return err instanceof Error ? err.message : "Terjadi kesalahan yang tidak diketahui.";
}
function SolanaPublishButton({ recordId, recordHash }) {
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [signature, setSignature] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	async function publishHash() {
		if (loading || signature) return;
		setLoading(true);
		setError("");
		setMessage("");
		let submittedSignature = "";
		try {
			if (!recordId || !recordHash) throw new Error("ID catatan atau hash integritas tidak tersedia.");
			const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
			if (sessionError) throw new Error(`Gagal memeriksa sesi login: ${sessionError.message}`);
			if (!sessionData.session) throw new Error("Sesi login tidak ditemukan. Silakan login kembali.");
			const { data: existing, error: fetchError } = await supabase.from("energy_records").select("solana_signature, solana_network, solana_confirmed_at").eq("id", recordId).maybeSingle();
			if (fetchError) throw new Error(`Gagal membaca energy_records:\n${getErrorMessage(fetchError)}`);
			if (!existing) throw new Error("Data energy_records tidak ditemukan atau tidak dapat diakses.");
			if (existing.solana_signature) {
				setSignature(existing.solana_signature);
				setMessage(existing.solana_confirmed_at ? "Hash sudah tersimpan dan dikonfirmasi di Solana." : "Signature sudah tersimpan. Silakan periksa status transaksi di Solana Explorer.");
				return;
			}
			const provider = window.phantom?.solana;
			if (!provider?.isPhantom) throw new Error("Phantom Wallet tidak ditemukan. Silakan instal atau aktifkan ekstensi Phantom.");
			const walletAddress = (provider.publicKey ? provider.publicKey : (await provider.connect()).publicKey).toString();
			const walletPublicKey = new PublicKey(walletAddress);
			const connection = new Connection(DEVNET_RPC, "confirmed");
			setMessage("Menghubungkan ke Solana Devnet...");
			const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash("confirmed");
			const memo = `ENERGY_LEDGER|v1|${recordHash}`;
			const memoData = Buffer.from(memo, "utf8");
			const memoInstruction = new TransactionInstruction({
				programId: MEMO_PROGRAM_ID,
				keys: [{
					pubkey: walletPublicKey,
					isSigner: true,
					isWritable: false
				}],
				data: memoData
			});
			const transaction = new Transaction({
				feePayer: walletPublicKey,
				blockhash,
				lastValidBlockHeight
			});
			transaction.add(memoInstruction);
			setMessage("Menunggu persetujuan transaksi dari Phantom...");
			const txSignature = (await provider.signAndSendTransaction(transaction, { preflightCommitment: "confirmed" })).signature;
			if (!txSignature) throw new Error("Phantom tidak mengembalikan signature transaksi.");
			submittedSignature = txSignature;
			setSignature(txSignature);
			setMessage("Transaksi berhasil dikirim. Sedang menyimpan signature ke database...");
			const { data: savedRecord, error: saveError } = await supabase.from("energy_records").update({
				solana_signature: txSignature,
				solana_wallet: walletAddress,
				solana_network: "devnet"
			}).eq("id", recordId).is("solana_signature", null).select("id").maybeSingle();
			if (saveError) throw new Error(`TRANSAKSI SOLANA SUDAH DIKIRIM, TETAPI GAGAL MENYIMPAN SIGNATURE KE SUPABASE.\n\n${getErrorMessage(saveError)}\n\nSignature: ${txSignature}`);
			if (!savedRecord) throw new Error(`Database tidak mengembalikan data yang diperbarui. Mungkin signature sudah tersimpan atau kondisi UPDATE tidak cocok.\n\nSignature: ${txSignature}`);
			setMessage("Signature tersimpan. Menunggu konfirmasi jaringan Solana...");
			if ((await connection.confirmTransaction({
				signature: txSignature,
				blockhash,
				lastValidBlockHeight
			}, "confirmed")).value.err) throw new Error(`Transaksi mengalami kegagalan di jaringan Solana.\nSignature: ${txSignature}`);
			const { error: confirmSaveError } = await supabase.from("energy_records").update({ solana_confirmed_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", recordId).eq("solana_signature", txSignature);
			if (confirmSaveError) throw new Error(`Transaksi sudah dikonfirmasi di Solana, tetapi waktu konfirmasi gagal disimpan ke Supabase.\n\n${getErrorMessage(confirmSaveError)}\n\nSignature: ${txSignature}`);
			setMessage("Berhasil! Hash integritas sudah tercatat dan dikonfirmasi di Solana Devnet.");
		} catch (err) {
			console.error("Solana publishing error:", err);
			const errorMessage = getErrorMessage(err);
			setError(errorMessage);
			if (submittedSignature) setMessage("Signature sudah diperoleh. Jangan mengirim transaksi ulang sebelum memeriksa statusnya.");
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 rounded-lg border p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-semibold",
				children: "Blockchain Solana"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "Catat hash integritas data ke Solana Devnet melalui Phantom Wallet."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => void publishHash(),
				disabled: loading || Boolean(signature),
				className: "rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50",
				children: loading ? "Memproses transaksi..." : signature ? "Transaksi Sudah Dikirim" : "Simpan Hash ke Solana"
			}),
			message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "break-words whitespace-pre-line text-sm text-green-600",
				children: message
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "overflow-x-auto whitespace-pre-wrap break-words rounded-md bg-destructive/10 p-3 text-sm text-destructive",
				children: error
			}),
			signature && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: "Transaction Signature"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "break-all font-mono text-xs",
						children: signature
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `${EXPLORER_URL}${signature}?cluster=devnet`,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-block text-primary underline",
						children: "Lihat transaksi di Solana Explorer"
					})
				]
			})
		]
	});
}
function VerifyPage() {
	const { user, role, loading: authLoading } = useAuth();
	const navigate = useNavigate();
	const [q, setQ] = (0, import_react.useState)("");
	const [notes, setNotes] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [actionError, setActionError] = (0, import_react.useState)("");
	const [notFound, setNotFound] = (0, import_react.useState)("");
	const [history, setHistory] = (0, import_react.useState)([]);
	const [historyLoading, setHistoryLoading] = (0, import_react.useState)(false);
	const [historyError, setHistoryError] = (0, import_react.useState)("");
	const [result, setResult] = (0, import_react.useState)(null);
	const canVerify = role === "admin" || role === "verifikator";
	const isAdmin = role === "admin";
	(0, import_react.useEffect)(() => {
		if (!authLoading && user && role === "customer") navigate({
			to: "/user",
			replace: true
		});
	}, [
		authLoading,
		user,
		role,
		navigate
	]);
	const loadHistory = async (recordId) => {
		setHistoryLoading(true);
		setHistoryError("");
		try {
			const { data, error: historyFetchError } = await supabase.from("verifications").select("id, verifier_id, decision, notes, created_at").eq("record_id", recordId).order("created_at", { ascending: false });
			if (historyFetchError) throw historyFetchError;
			const rows = data ?? [];
			setHistory(rows);
			return rows;
		} catch (err) {
			console.error("Gagal mengambil riwayat verifikasi:", err);
			setHistoryError(err instanceof Error ? err.message : "Gagal mengambil riwayat verifikasi.");
			return [];
		} finally {
			setHistoryLoading(false);
		}
	};
	const loadLatestDecision = async (recordId) => {
		const { data, error: latestError } = await supabase.from("verifications").select("decision").eq("record_id", recordId).order("created_at", { ascending: false }).limit(1).maybeSingle();
		if (latestError) throw latestError;
		return data?.decision ?? null;
	};
	const submit = async (e) => {
		e.preventDefault();
		const value = q.trim();
		if (value.length < 4 || value.length > 70 || !/^[A-Za-z0-9-]+$/.test(value)) {
			setError("Masukkan kode verifikasi, UUID catatan, atau hash yang valid.");
			return;
		}
		setLoading(true);
		setError("");
		setActionError("");
		setNotFound("");
		setResult(null);
		setHistory([]);
		setHistoryError("");
		setNotes("");
		try {
			const { data, error: lookupError } = await supabase.rpc("lookup_energy_record", { search_key: value });
			if (lookupError) throw lookupError;
			const record = data?.[0];
			if (!record) {
				setNotFound(value);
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
			const block = {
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
			const payload = `${block.index}|${block.timestamp}|${serialized}|${block.previousHash}`;
			const recomputedHash = await sha256(payload);
			const hashOk = recomputedHash === block.hash;
			const expectedPreviousHash = block.index === 0 ? GENESIS_PREV : record.expected_previous_hash;
			const linkOk = block.previousHash === expectedPreviousHash;
			let latestDecision = null;
			if (canVerify) {
				latestDecision = await loadLatestDecision(record.id);
				await loadHistory(record.id);
			} else {
				const { data: verification, error: verificationError } = await supabase.rpc("lookup_energy_verification", { search_record_id: record.id });
				if (verificationError) throw verificationError;
				if (typeof verification === "string") latestDecision = verification;
				else if (verification && typeof verification === "object") latestDecision = verification.decision ?? null;
			}
			setResult({
				block,
				check: {
					hashOk,
					linkOk,
					recomputedHash
				},
				decision: latestDecision,
				query: value
			});
		} catch (err) {
			console.error("Gagal memverifikasi catatan:", err);
			setError(err instanceof Error ? err.message : "Terjadi kesalahan saat memeriksa catatan.");
		} finally {
			setLoading(false);
		}
	};
	const saveDecision = async (decision) => {
		if (!user || !canVerify || !result) {
			setActionError("Silakan login menggunakan akun admin atau verifikator.");
			return;
		}
		if (decision === "approved" && (!result.check.hashOk || !result.check.linkOk)) {
			setActionError("Catatan tidak dapat disetujui karena integritas hash tidak valid.");
			return;
		}
		if (decision === "rejected" && !notes.trim()) {
			setActionError("Alasan penolakan wajib diisi sebelum menolak catatan.");
			return;
		}
		setSaving(true);
		setActionError("");
		try {
			const { error: insertError } = await supabase.from("verifications").insert({
				record_id: result.block.data.id,
				verifier_id: user.id,
				decision,
				notes: notes.trim() || null
			});
			if (insertError) throw insertError;
			setResult((previous) => previous ? {
				...previous,
				decision
			} : previous);
			setNotes("");
			await loadHistory(result.block.data.id);
		} catch (err) {
			console.error("Gagal menyimpan keputusan:", err);
			setActionError(err instanceof Error ? err.message : "Gagal menyimpan keputusan verifikasi.");
		} finally {
			setSaving(false);
		}
	};
	if (authLoading || user && role === "customer") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingState, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-3xl space-y-6 px-4 py-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanSearch, { className: "h-6 w-6" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-4 text-3xl font-semibold tracking-tight",
							children: "Verifikasi catatan energi"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted-foreground",
							children: "Masukkan kode verifikasi, ID catatan, atau transaction hash."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: submit,
						className: "flex flex-col gap-2 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Contoh: EL-XXXXXXX",
							className: "font-mono",
							maxLength: 70,
							"aria-label": "Kode verifikasi"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: loading,
							children: loading ? "Memeriksa..." : "Verifikasi"
						})]
					}), error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-destructive",
						children: error
					})]
				}),
				loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingState, {}),
				result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-sm",
							children: ["Hasil pemeriksaan:", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationBadge, { status: result.check.hashOk && result.check.linkOk ? "valid" : "invalid" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IntegrityStatusCard, { check: result.check }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: "Keputusan verifikator"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: result.decision === "approved" ? "Catatan telah disetujui." : result.decision === "rejected" ? "Catatan telah ditolak." : "Belum ada keputusan verifikasi."
							})]
						}),
						canVerify && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "space-y-4 p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-semibold",
										children: "Panel Keputusan Verifikator"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Berikan keputusan terhadap catatan konsumsi energi ini."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "verification-notes",
											className: "text-sm font-medium",
											children: "Catatan verifikasi"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											id: "verification-notes",
											value: notes,
											onChange: (e) => setNotes(e.target.value),
											placeholder: "Tuliskan catatan atau alasan penolakan...",
											rows: 3,
											maxLength: 1e3,
											className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Catatan wajib diisi jika memilih Rejected."
										})
									]
								}),
								result.decision && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										"Keputusan sebelumnya:",
										" ",
										result.decision === "approved" ? "Disetujui" : "Ditolak",
										". Keputusan baru akan disimpan sebagai riwayat tambahan."
									]
								}),
								actionError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-destructive",
									children: actionError
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-2 sm:flex-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										disabled: saving || authLoading || !result.check.hashOk || !result.check.linkOk,
										onClick: () => void saveDecision("approved"),
										className: "flex-1",
										children: saving ? "Menyimpan..." : "Setujui (Approved)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "destructive",
										disabled: saving || authLoading,
										onClick: () => void saveDecision("rejected"),
										className: "flex-1",
										children: saving ? "Menyimpan..." : "Tolak (Rejected)"
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "space-y-4 p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-semibold",
										children: "Riwayat Verifikasi"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Daftar seluruh keputusan verifikasi untuk catatan ini, dari yang terbaru."
								}),
								historyLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Memuat riwayat verifikasi..."
								}),
								historyError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-destructive",
									children: ["Gagal memuat riwayat: ", historyError]
								}),
								!historyLoading && !historyError && history.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Belum ada riwayat verifikasi."
								}),
								!historyLoading && history.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-3",
									children: history.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-sm font-semibold",
												children: ["Verifikasi #", history.length - index]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationBadge, { status: item.decision === "approved" ? "valid" : "invalid" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3 space-y-2 text-xs text-muted-foreground",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
													"Verifikator:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono text-foreground",
														children: item.verifier_id
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
													"Waktu:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-foreground",
														children: new Date(item.created_at).toLocaleString("id-ID", {
															dateStyle: "medium",
															timeStyle: "medium"
														})
													})
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
													"Catatan:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-foreground",
														children: item.notes || "Tidak ada catatan."
													})
												] })
											]
										})]
									}, item.id))
								})
							]
						})] }),
						!canVerify && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-xs text-muted-foreground",
							children: "Login sebagai admin atau verifikator untuk melihat riwayat dan memberikan keputusan."
						}),
						isAdmin && result.check.hashOk && result.check.linkOk && result.decision === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SolanaPublishButton, {
							recordId: result.block.data.id,
							recordHash: result.block.hash
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlockDetails, {
							block: result.block,
							check: result.check,
							publicView: true
						})
					]
				}),
				notFound && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchX, { className: "h-5 w-5" }),
					title: "Tidak Ditemukan",
					description: `Tidak ada catatan untuk "${notFound}" dalam data sistem.`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center pb-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationBadge, { status: "notfound" })
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-xs text-muted-foreground",
					children: "Halaman publik tidak menampilkan identitas pelanggan maupun ID meter."
				})
			]
		})]
	});
}
//#endregion
export { VerifyPage as component };
