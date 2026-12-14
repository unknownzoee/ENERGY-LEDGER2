globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-11-13T10:34:32.963Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/assets/AddConsumptionModal-BBhqrCab.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b81-WKQbHBjnNG6TdoDFkm+kV/2Pf7g\"",
		"mtime": "2026-12-08T13:49:05.341Z",
		"size": 7041,
		"path": "../public/assets/AddConsumptionModal-BBhqrCab.js"
	},
	"/assets/admin-BXGBR2ka.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"145-EN9vd31rvi2ox2k6De1Pirr9vAM\"",
		"mtime": "2026-12-08T13:49:06.118Z",
		"size": 325,
		"path": "../public/assets/admin-BXGBR2ka.js"
	},
	"/assets/admin.index-DBMltpIi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc8-u34pNC9U6rzA9pItwF7xp3qP0ng\"",
		"mtime": "2026-12-08T13:49:06.121Z",
		"size": 3272,
		"path": "../public/assets/admin.index-DBMltpIi.js"
	},
	"/assets/admin.records-B9ELVmHF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ffe-xe/qTzI5Tiz0aAZxFcRM2FH/dLI\"",
		"mtime": "2026-12-08T13:49:06.129Z",
		"size": 4094,
		"path": "../public/assets/admin.records-B9ELVmHF.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-11-13T10:34:32.963Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/admin.customers-CWIThcw2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19bf-pO7MxVeicCNouTHErO3709U+xE8\"",
		"mtime": "2026-12-08T13:49:06.118Z",
		"size": 6591,
		"path": "../public/assets/admin.customers-CWIThcw2.js"
	},
	"/assets/AppLayout-DBv9Rk0A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"52b1-cGlw8k3TT1R9RehPttmS6JGpMz8\"",
		"mtime": "2026-12-08T13:49:05.349Z",
		"size": 21169,
		"path": "../public/assets/AppLayout-DBv9Rk0A.js"
	},
	"/assets/ai-QGpHcorr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2048-vd87WeetnXq1hqXlCMJNzMgqQBY\"",
		"mtime": "2026-12-08T13:49:06.131Z",
		"size": 8264,
		"path": "../public/assets/ai-QGpHcorr.js"
	},
	"/assets/BlockDetails-CRWywbKr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c33-WgP2h9jXQZYsnkNZWvL0p30LJ/E\"",
		"mtime": "2026-12-08T13:49:05.366Z",
		"size": 3123,
		"path": "../public/assets/BlockDetails-CRWywbKr.js"
	},
	"/assets/arrow-right-K9RK2MIa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-0UIFZ1CRNWwba0gcBvSYoE4pK6g\"",
		"mtime": "2026-12-08T13:49:06.137Z",
		"size": 155,
		"path": "../public/assets/arrow-right-K9RK2MIa.js"
	},
	"/assets/common-Cv6dntCR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1921-dcSVNH5F5pa519NAJgf9pfy4u1Y\"",
		"mtime": "2026-12-08T13:49:06.137Z",
		"size": 6433,
		"path": "../public/assets/common-Cv6dntCR.js"
	},
	"/assets/ConsumptionTable-Bf_0Kqcr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1dba-UKLF9LuzF7xf8P1igHw68ndfR4g\"",
		"mtime": "2026-12-08T13:49:05.368Z",
		"size": 7610,
		"path": "../public/assets/ConsumptionTable-Bf_0Kqcr.js"
	},
	"/assets/button-C2STn3aD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ac2-6XTHmUaomamp50aefMNfMJVsxX8\"",
		"mtime": "2026-12-08T13:49:06.137Z",
		"size": 2754,
		"path": "../public/assets/button-C2STn3aD.js"
	},
	"/assets/database-DFLt0pXT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e9-JYLPrlM7NAWZm0SnAh31568LWYA\"",
		"mtime": "2026-12-08T13:49:06.158Z",
		"size": 233,
		"path": "../public/assets/database-DFLt0pXT.js"
	},
	"/assets/gauge-s4ow0e_a.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a6-+Oa3e9R4JN6UD68a8vVYjv0aqUg\"",
		"mtime": "2026-12-08T13:49:06.169Z",
		"size": 166,
		"path": "../public/assets/gauge-s4ow0e_a.js"
	},
	"/assets/dist-BYVQMWt5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47aa-lbogb4xMoJys/Gmpwd31tRr5F0o\"",
		"mtime": "2026-12-08T13:49:06.158Z",
		"size": 18346,
		"path": "../public/assets/dist-BYVQMWt5.js"
	},
	"/assets/input-IoQBgvH8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"246-6jNQ33wsZd47wHoi1aFof6oxMsI\"",
		"mtime": "2026-12-08T13:49:06.169Z",
		"size": 582,
		"path": "../public/assets/input-IoQBgvH8.js"
	},
	"/assets/hero-chain-CXUk33KT.jpg": {
		"type": "image/jpeg",
		"etag": "\"1e858-3CaKqZTLaudmvDOH5KhIQ6UBAO8\"",
		"mtime": "2026-12-08T13:49:06.587Z",
		"size": 125016,
		"path": "../public/assets/hero-chain-CXUk33KT.jpg"
	},
	"/assets/EnergyConsumptionChart-VYBWJ0nx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"600d7-Q6GjRLhTcXx9kkN+5khSzArNhUg\"",
		"mtime": "2026-12-08T13:49:05.383Z",
		"size": 393431,
		"path": "../public/assets/EnergyConsumptionChart-VYBWJ0nx.js"
	},
	"/assets/link-eCChws3W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bff-KpZWKHYZnoJCaA+94EOO43m8Sxo\"",
		"mtime": "2026-12-08T13:49:06.169Z",
		"size": 11263,
		"path": "../public/assets/link-eCChws3W.js"
	},
	"/assets/index-BjVjKMLm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6b97f-gklByLrHwHMgVhLFHE3QzHD1lOs\"",
		"mtime": "2026-12-08T13:49:04.604Z",
		"size": 440703,
		"path": "../public/assets/index-BjVjKMLm.js"
	},
	"/assets/login-DmPUhIWu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e93-JsnztLO1weuZlofjyT8HmkCXugM\"",
		"mtime": "2026-12-08T13:49:06.201Z",
		"size": 3731,
		"path": "../public/assets/login-DmPUhIWu.js"
	},
	"/assets/Navbar-JqW7NOf_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c27-fr357xzYfSKqaq9ewcLOrwTZyGE\"",
		"mtime": "2026-12-08T13:49:06.105Z",
		"size": 3111,
		"path": "../public/assets/Navbar-JqW7NOf_.js"
	},
	"/assets/Match-WyvOM5BM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11ad-S1RuPpb+agmi8/VZWasMPcyWK7M\"",
		"mtime": "2026-12-08T13:49:06.105Z",
		"size": 4525,
		"path": "../public/assets/Match-WyvOM5BM.js"
	},
	"/assets/plus-BQeictDu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f-als3bBei9aVdzWB2tvulGx4Gkrg\"",
		"mtime": "2026-12-08T13:49:06.206Z",
		"size": 143,
		"path": "../public/assets/plus-BQeictDu.js"
	},
	"/assets/ProtectedRoute-BgymghU1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f9-+7ig3htRuDkXGYq7DznXMmAcUBI\"",
		"mtime": "2026-12-08T13:49:06.105Z",
		"size": 1273,
		"path": "../public/assets/ProtectedRoute-BgymghU1.js"
	},
	"/assets/records._id-CvVUfMC6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f5a-J52m+ZCdJoFmFBfr8rzz0vkBAb8\"",
		"mtime": "2026-12-08T13:49:06.206Z",
		"size": 3930,
		"path": "../public/assets/records._id-CvVUfMC6.js"
	},
	"/assets/records._id-D4eqTyaW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17e4-1z7CpjZ1V0GYLiSG3yU2IkUfofU\"",
		"mtime": "2026-12-08T13:49:06.206Z",
		"size": 6116,
		"path": "../public/assets/records._id-D4eqTyaW.js"
	},
	"/assets/register-cw3D-Uof.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4f-nmPLQtifOqz5OQeHYSSIlXi85wo\"",
		"mtime": "2026-12-08T13:49:06.217Z",
		"size": 3919,
		"path": "../public/assets/register-cw3D-Uof.js"
	},
	"/assets/refresh-cw-9b9_BqnJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"137-hzte/jY5EHM/l00uDNCC5RYyj1Q\"",
		"mtime": "2026-12-08T13:49:06.206Z",
		"size": 311,
		"path": "../public/assets/refresh-cw-9b9_BqnJ.js"
	},
	"/assets/root-DLTE-HSj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20-vSYConOtSP6ciwr9zKsPixNwWmc\"",
		"mtime": "2026-12-08T13:49:06.217Z",
		"size": 32,
		"path": "../public/assets/root-DLTE-HSj.js"
	},
	"/assets/routes-BRLk74bX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16b9-/D8lC4MmtO+c0scCZRG1ZUF40TE\"",
		"mtime": "2026-12-08T13:49:06.222Z",
		"size": 5817,
		"path": "../public/assets/routes-BRLk74bX.js"
	},
	"/assets/scan-search-Dbsn32lo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"179-hm1aQSzy+ZknPw13g+11w0MjSoA\"",
		"mtime": "2026-12-08T13:49:06.223Z",
		"size": 377,
		"path": "../public/assets/scan-search-Dbsn32lo.js"
	},
	"/assets/select-CjWLazOs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7a74-vv8S3VJRcVDerF99u0bO3pNPo+o\"",
		"mtime": "2026-12-08T13:49:06.223Z",
		"size": 31348,
		"path": "../public/assets/select-CjWLazOs.js"
	},
	"/assets/styles-Q7qsDiEj.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"144e5-2sQr1PcLG4//m2GQ4MMEyJYyrhU\"",
		"mtime": "2026-12-08T13:49:06.587Z",
		"size": 83173,
		"path": "../public/assets/styles-Q7qsDiEj.css"
	},
	"/assets/update-password-D3JXsXqy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"860-5it3LbXfwAfcft5Ql3Vyv8UWZdw\"",
		"mtime": "2026-12-08T13:49:06.377Z",
		"size": 2144,
		"path": "../public/assets/update-password-D3JXsXqy.js"
	},
	"/assets/supabase-BrcsmT94.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35c33-5eb4I1bxGVSwHSBdl/R/Yr1XDMg\"",
		"mtime": "2026-12-08T13:49:06.265Z",
		"size": 220211,
		"path": "../public/assets/supabase-BrcsmT94.js"
	},
	"/assets/useMatch-CfCRjCGe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26a-kqALlOwr6T2VzGcGTbLveCPtDOE\"",
		"mtime": "2026-12-08T13:49:06.381Z",
		"size": 618,
		"path": "../public/assets/useMatch-CfCRjCGe.js"
	},
	"/assets/useNavigate-zRFmLAK6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"de-sjUC3kQbAs5FZJ1PsIrb+dec+qo\"",
		"mtime": "2026-12-08T13:49:06.381Z",
		"size": 222,
		"path": "../public/assets/useNavigate-zRFmLAK6.js"
	},
	"/assets/user-CkYwOl76.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"114c-3Hx6slAbiDTzPunldvKTSR2n1wg\"",
		"mtime": "2026-12-08T13:49:06.381Z",
		"size": 4428,
		"path": "../public/assets/user-CkYwOl76.js"
	},
	"/assets/useRouter-CWjouz-n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"91-q2OGVhBJLw9jIhYa/RyNpA/zz/M\"",
		"mtime": "2026-12-08T13:49:06.381Z",
		"size": 145,
		"path": "../public/assets/useRouter-CWjouz-n.js"
	},
	"/assets/users-t8AELM5e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"128-cFPqwk8dKHIEpOuUrEQ59ymSTwA\"",
		"mtime": "2026-12-08T13:49:06.389Z",
		"size": 296,
		"path": "../public/assets/users-t8AELM5e.js"
	},
	"/assets/utils-vXu1FFm-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9bdd-Jj/6exG+Q2bFU4BF00QI0CMhXbU\"",
		"mtime": "2026-12-08T13:49:06.391Z",
		"size": 39901,
		"path": "../public/assets/utils-vXu1FFm-.js"
	},
	"/assets/verifikator-BC_3wacI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bb0-jnHn2Q9+k+NC9FLTLWbzJw/0e/o\"",
		"mtime": "2026-12-08T13:49:06.424Z",
		"size": 2992,
		"path": "../public/assets/verifikator-BC_3wacI.js"
	},
	"/assets/verify-Dc5vXHtg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e2e2-o0yOSz9yEkVmldXvAwS5i7CGC7s\"",
		"mtime": "2026-12-08T13:49:06.424Z",
		"size": 254690,
		"path": "../public/assets/verify-Dc5vXHtg.js"
	},
	"/assets/x-BlGbTRJP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-IklD0rJGRZUs4M7sXExSG8KNLYg\"",
		"mtime": "2026-12-08T13:49:06.587Z",
		"size": 144,
		"path": "../public/assets/x-BlGbTRJP.js"
	},
	"/assets/zap-BTb00HZ5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc-Gqyl60fMe2/LVV3sB26LHDYdc5E\"",
		"mtime": "2026-12-08T13:49:06.587Z",
		"size": 252,
		"path": "../public/assets/zap-BTb00HZ5.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_9KpsI1 = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_9KpsI1
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
