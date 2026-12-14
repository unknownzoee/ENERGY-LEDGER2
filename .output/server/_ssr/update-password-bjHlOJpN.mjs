import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./supabase-B5NS2vKN.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as Card, t as Button } from "./button-WIGrqYDG.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/update-password-bjHlOJpN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function UpdatePasswordPage() {
	const navigate = useNavigate();
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)("");
	const handleSubmit = async (event) => {
		event.preventDefault();
		setMessage("");
		if (password.length < 6) {
			setMessage("Password minimal 6 karakter.");
			return;
		}
		if (password !== confirmPassword) {
			setMessage("Konfirmasi password tidak cocok.");
			return;
		}
		setLoading(true);
		try {
			const { error } = await supabase.auth.updateUser({ password });
			if (error) throw error;
			setMessage("Password berhasil diperbarui. Mengarahkan ke login...");
			await supabase.auth.signOut();
			setTimeout(() => {
				navigate({ to: "/login" });
			}, 1500);
		} catch (error) {
			setMessage(error instanceof Error ? error.message : "Gagal memperbarui password.");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "flex min-h-screen items-center justify-center bg-background px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "w-full max-w-md p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mb-2 text-center text-2xl font-bold",
					children: "Buat Password Baru"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-6 text-center text-sm text-muted-foreground",
					children: "Masukkan password baru akun Energy Ledger."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "password",
								className: "text-sm font-medium",
								children: "Password Baru"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "password",
								type: "password",
								value: password,
								onChange: (e) => setPassword(e.target.value),
								minLength: 6,
								required: true,
								className: "h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "confirmPassword",
								className: "text-sm font-medium",
								children: "Konfirmasi Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "confirmPassword",
								type: "password",
								value: confirmPassword,
								onChange: (e) => setConfirmPassword(e.target.value),
								minLength: 6,
								required: true,
								className: "h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
							})]
						}),
						message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-md bg-muted p-3 text-sm",
							children: message
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "w-full",
							disabled: loading,
							children: loading ? "Menyimpan..." : "Simpan Password Baru"
						})
					]
				})
			]
		})
	});
}
//#endregion
export { UpdatePasswordPage as component };
