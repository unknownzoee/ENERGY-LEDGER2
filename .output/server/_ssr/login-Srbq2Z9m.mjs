import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./supabase-B5NS2vKN.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as Card, t as Button } from "./button-WIGrqYDG.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-Srbq2Z9m.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const navigate = useNavigate();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [resetLoading, setResetLoading] = (0, import_react.useState)(false);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)("");
	const [successMessage, setSuccessMessage] = (0, import_react.useState)("");
	const handleLogin = async (event) => {
		event.preventDefault();
		setLoading(true);
		setErrorMessage("");
		setSuccessMessage("");
		try {
			const { data, error } = await supabase.auth.signInWithPassword({
				email: email.trim(),
				password
			});
			if (error) throw error;
			if (!data.user) throw new Error("Data pengguna tidak ditemukan.");
			const { data: profile, error: profileError } = await supabase.from("profiles").select("role").eq("id", data.user.id).maybeSingle();
			if (profileError) throw new Error(`Login berhasil, tetapi gagal mengambil profil: ${profileError.message}`);
			if (!profile?.role) throw new Error("Login berhasil, tetapi role pengguna belum ditemukan di tabel profiles.");
			if (profile.role === "admin") await navigate({ to: "/admin" });
			else if (profile.role === "verifikator") await navigate({ to: "/verifikator" });
			else if (profile.role === "customer") await navigate({ to: "/user" });
			else throw new Error(`Role pengguna tidak dikenali: ${profile.role}`);
		} catch (error) {
			console.error("LOGIN ERROR:", error);
			setErrorMessage(error instanceof Error ? error.message : JSON.stringify(error));
		} finally {
			setLoading(false);
		}
	};
	const handleResetPassword = async () => {
		setErrorMessage("");
		setSuccessMessage("");
		if (!email.trim()) {
			setErrorMessage("Masukkan email terlebih dahulu.");
			return;
		}
		setResetLoading(true);
		try {
			const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/update-password` });
			if (error) throw error;
			setSuccessMessage("Email reset password berhasil dikirim. Silakan periksa Inbox atau folder Spam.");
		} catch (error) {
			console.error("RESET PASSWORD ERROR:", error);
			setErrorMessage(error instanceof Error ? error.message : "Gagal mengirim email reset password.");
		} finally {
			setResetLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "flex min-h-screen items-center justify-center bg-background px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "w-full max-w-md p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-7 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-bold tracking-tight",
						children: "Energy Ledger"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "Masuk ke akun Anda untuk melanjutkan"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleLogin,
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "email",
								className: "text-sm font-medium",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "email",
								type: "email",
								value: email,
								onChange: (event) => setEmail(event.target.value),
								placeholder: "nama@email.com",
								required: true,
								className: "h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "password",
								className: "text-sm font-medium",
								children: "Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "password",
								type: "password",
								value: password,
								onChange: (event) => setPassword(event.target.value),
								placeholder: "Masukkan password",
								required: true,
								className: "h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleResetPassword,
								disabled: resetLoading,
								className: "text-sm text-primary hover:underline disabled:opacity-50",
								children: resetLoading ? "Mengirim email..." : "Lupa Password?"
							})
						}),
						errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive",
							children: errorMessage
						}),
						successMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-md border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-700",
							children: successMessage
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "w-full",
							disabled: loading,
							children: loading ? "Sedang masuk..." : "Login"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 text-center text-sm text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "text-primary hover:underline",
						children: "Kembali ke halaman utama"
					})
				})
			]
		})
	});
}
//#endregion
export { LoginPage as component };
