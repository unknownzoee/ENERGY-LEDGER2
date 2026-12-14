import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./supabase-B5NS2vKN.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as Card, t as Button } from "./button-WIGrqYDG.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/register-CHu-r2oy.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RegisterPage() {
	const navigate = useNavigate();
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)("");
	const [successMessage, setSuccessMessage] = (0, import_react.useState)("");
	const handleRegister = async (event) => {
		event.preventDefault();
		setErrorMessage("");
		setSuccessMessage("");
		if (password.length < 6) {
			setErrorMessage("Password minimal harus 6 karakter.");
			return;
		}
		if (password !== confirmPassword) {
			setErrorMessage("Konfirmasi password tidak sama.");
			return;
		}
		setLoading(true);
		try {
			const { data, error } = await supabase.auth.signUp({
				email: email.trim(),
				password,
				options: { data: { full_name: fullName.trim() } }
			});
			if (error) throw error;
			if (data.session) {
				setSuccessMessage("Pendaftaran berhasil! Akun pelanggan Anda sudah dibuat.");
				await navigate({ to: "/user" });
			} else setSuccessMessage("Pendaftaran berhasil. Silakan periksa email Anda untuk melakukan verifikasi sebelum login.");
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : "Terjadi kesalahan saat pendaftaran.");
		} finally {
			setLoading(false);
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
						children: "Buat akun pelanggan baru"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleRegister,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "fullName",
								className: "text-sm font-medium",
								children: "Nama lengkap"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "fullName",
								type: "text",
								value: fullName,
								onChange: (event) => setFullName(event.target.value),
								placeholder: "Masukkan nama lengkap",
								required: true,
								className: "h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
							})]
						}),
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
								placeholder: "Minimal 6 karakter",
								minLength: 6,
								required: true,
								className: "h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "confirmPassword",
								className: "text-sm font-medium",
								children: "Konfirmasi password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "confirmPassword",
								type: "password",
								value: confirmPassword,
								onChange: (event) => setConfirmPassword(event.target.value),
								placeholder: "Ulangi password",
								required: true,
								className: "h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
							})]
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
							children: loading ? "Mendaftarkan..." : "Daftar sebagai Pelanggan"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 text-center text-sm text-muted-foreground",
					children: [
						"Sudah memiliki akun?",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/login",
							className: "text-primary hover:underline",
							children: "Login di sini"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 text-center text-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "text-muted-foreground hover:underline",
						children: "Kembali ke halaman utama"
					})
				})
			]
		})
	});
}
//#endregion
export { RegisterPage as component };
