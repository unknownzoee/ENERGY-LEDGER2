import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./supabase-B5NS2vKN.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AuthProvider-BOg_acFN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var AuthContext = (0, import_react.createContext)(void 0);
function AuthProvider({ children }) {
	const [session, setSession] = (0, import_react.useState)(null);
	const [role, setRole] = (0, import_react.useState)(null);
	const [isSuperAdmin, setIsSuperAdmin] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const loadProfile = async (user) => {
		if (!user) {
			setRole(null);
			setIsSuperAdmin(false);
			return;
		}
		try {
			const { data, error } = await supabase.from("profiles").select("role, is_super_admin").eq("id", user.id).maybeSingle();
			if (error) {
				console.error("Gagal mengambil profil:", error.message);
				setRole(null);
				setIsSuperAdmin(false);
				return;
			}
			setRole(data?.role ?? null);
			setIsSuperAdmin(data?.is_super_admin ?? false);
		} catch (error) {
			console.error("Kesalahan saat mengambil profil:", error instanceof Error ? error.message : String(error));
			setRole(null);
			setIsSuperAdmin(false);
		}
	};
	const refreshProfile = async () => {
		await loadProfile(session?.user ?? null);
	};
	(0, import_react.useEffect)(() => {
		let mounted = true;
		const initialize = async () => {
			try {
				const { data, error } = await supabase.auth.getSession();
				if (error) throw error;
				if (!mounted) return;
				setSession(data.session);
				await loadProfile(data.session?.user ?? null);
			} catch (error) {
				console.error("Gagal memuat sesi autentikasi:", error instanceof Error ? error.message : String(error));
				if (mounted) {
					setSession(null);
					setRole(null);
					setIsSuperAdmin(false);
				}
			} finally {
				if (mounted) setLoading(false);
			}
		};
		initialize();
		const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, newSession) => {
			if (!mounted) return;
			setSession(newSession);
			if (!newSession) {
				setRole(null);
				setIsSuperAdmin(false);
				setLoading(false);
				return;
			}
			setLoading(true);
			setTimeout(() => {
				if (!mounted) return;
				loadProfile(newSession.user).finally(() => {
					if (mounted) setLoading(false);
				});
			}, 0);
		});
		return () => {
			mounted = false;
			subscription.unsubscribe();
		};
	}, []);
	const signOut = async () => {
		const { error } = await supabase.auth.signOut();
		if (error) throw error;
		setSession(null);
		setRole(null);
		setIsSuperAdmin(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value: {
			session,
			user: session?.user ?? null,
			role,
			isSuperAdmin,
			loading,
			signOut,
			refreshProfile
		},
		children
	});
}
function useAuth() {
	const context = (0, import_react.useContext)(AuthContext);
	if (!context) throw new Error("useAuth harus digunakan di dalam AuthProvider");
	return context;
}
//#endregion
export { useAuth as n, AuthProvider as t };
