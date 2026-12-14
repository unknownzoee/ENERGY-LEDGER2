import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { g as Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as AppLayout } from "./AppLayout-DKTOb0yU.mjs";
import { t as ProtectedRoute } from "./ProtectedRoute-YIy1ps5O.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-BrRExBnX.js
var import_jsx_runtime = require_jsx_runtime();
function AdminLayout() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProtectedRoute, {
		allowedRoles: ["admin"],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppLayout, {
			role: "admin",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
		})
	});
}
//#endregion
export { AdminLayout as component };
