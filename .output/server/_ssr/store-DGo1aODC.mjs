import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-DGo1aODC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var GENESIS_PREV = "0".repeat(64);
async function sha256(input) {
	const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
	return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
/** Canonical serialization with fixed field order so hashes are reproducible. */
function serializeRecord(r) {
	return JSON.stringify([
		r.id,
		r.meterId,
		r.customerId,
		r.period,
		r.kwh,
		r.recordedAt,
		r.verificationCode
	]);
}
function blockPayload(index, timestamp, data, previousHash) {
	return `${index}|${timestamp}|${serializeRecord(data)}|${previousHash}`;
}
async function computeBlockHash(b) {
	return sha256(blockPayload(b.index, b.timestamp, b.data, b.previousHash));
}
async function createBlock(index, data, previousHash) {
	const timestamp = data.recordedAt;
	return {
		index,
		timestamp,
		data,
		previousHash,
		hash: await computeBlockHash({
			index,
			timestamp,
			data,
			previousHash
		})
	};
}
async function checkChain(chain) {
	const out = {};
	for (let i = 0; i < chain.length; i++) {
		const b = chain[i];
		const recomputedHash = await computeBlockHash(b);
		const expectedPrev = i === 0 ? GENESIS_PREV : chain[i - 1].hash;
		out[b.data.id] = {
			hashOk: recomputedHash === b.hash,
			linkOk: b.previousHash === expectedPrev,
			recomputedHash
		};
	}
	return out;
}
function txHash(b) {
	return `0x${b.hash}`;
}
function makeVerificationCode(seed) {
	let h = 2166136261;
	for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
	return `EL-${(h >>> 0).toString(36).toUpperCase().padStart(7, "0").slice(0, 7)}`;
}
var CUSTOMERS = [
	{
		id: "CUS-001",
		name: "Rumah Contoh A",
		meterId: "MTR-DEMO-1001",
		tariff: "R-1 / 1.300 VA"
	},
	{
		id: "CUS-002",
		name: "Toko Contoh B",
		meterId: "MTR-DEMO-1002",
		tariff: "B-1 / 2.200 VA"
	},
	{
		id: "CUS-003",
		name: "Kantor Contoh C",
		meterId: "MTR-DEMO-1003",
		tariff: "B-2 / 5.500 VA"
	},
	{
		id: "CUS-004",
		name: "Rumah Contoh D",
		meterId: "MTR-DEMO-1004",
		tariff: "R-1 / 900 VA"
	}
];
var BASE = [
	180,
	420,
	960,
	120
];
function monthsBack(n, from = new Date(2026, 9, 1)) {
	const list = [];
	for (let i = n - 1; i >= 0; i--) {
		const d = new Date(from.getFullYear(), from.getMonth() - i, 1);
		list.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
	}
	return list;
}
function recordId(n) {
	return `REC-${String(n).padStart(4, "0")}`;
}
async function buildSeedChain() {
	const months = monthsBack(9);
	const records = [];
	let n = 1;
	months.forEach((period, mi) => {
		CUSTOMERS.forEach((c, ci) => {
			const season = 1 + .18 * Math.sin((mi + ci) * .9);
			const kwh = Math.round(BASE[ci] * season * 10) / 10;
			const [y, m] = period.split("-").map(Number);
			const recordedAt = new Date(Date.UTC(y, m, 1, 2 + ci, 15 * ci)).toISOString();
			const id = recordId(n++);
			records.push({
				id,
				meterId: c.meterId,
				customerId: c.id,
				period,
				kwh,
				recordedAt,
				verificationCode: makeVerificationCode(id + recordedAt)
			});
		});
	});
	const chain = [];
	for (const r of records) {
		const prev = chain.length ? chain[chain.length - 1].hash : GENESIS_PREV;
		chain.push(await createBlock(chain.length, r, prev));
	}
	return chain;
}
var KEY = "energy-ledger-demo-v1";
var Ctx = (0, import_react.createContext)(null);
function LedgerProvider({ children }) {
	const [chain, setChain] = (0, import_react.useState)([]);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [checks, setChecks] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		(async () => {
			try {
				const raw = localStorage.getItem(KEY);
				const parsed = raw ? JSON.parse(raw) : null;
				setChain(parsed && Array.isArray(parsed) && parsed.length ? parsed : await buildSeedChain());
			} catch {
				setError("Gagal memuat data demo. Coba atur ulang data.");
				setChain(await buildSeedChain());
			} finally {
				setReady(true);
			}
		})();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		localStorage.setItem(KEY, JSON.stringify(chain));
		let cancelled = false;
		checkChain(chain).then((c) => !cancelled && setChecks(c));
		return () => {
			cancelled = true;
		};
	}, [chain, ready]);
	const statusOf = (0, import_react.useCallback)((id) => {
		const c = checks[id];
		if (!c) return "pending";
		return c.hashOk && c.linkOk ? "valid" : "invalid";
	}, [checks]);
	const addRecord = (0, import_react.useCallback)(async ({ customerId, period, kwh }) => {
		const cust = CUSTOMERS.find((c) => c.id === customerId);
		if (!cust) throw new Error("Pelanggan tidak ditemukan");
		const id = recordId(chain.length + 1);
		const recordedAt = (/* @__PURE__ */ new Date()).toISOString();
		const rec = {
			id,
			meterId: cust.meterId,
			customerId,
			period,
			kwh,
			recordedAt,
			verificationCode: makeVerificationCode(id + recordedAt)
		};
		const prev = chain.length ? chain[chain.length - 1].hash : GENESIS_PREV;
		const block = await createBlock(chain.length, rec, prev);
		setChain((c) => [...c, block]);
		return block;
	}, [chain]);
	const tamper = (0, import_react.useCallback)((id) => {
		setChain((c) => c.map((b) => {
			if (b.data.id !== id || b.tamperedOriginalKwh !== void 0) return b;
			const altered = Math.round(b.data.kwh * .6 * 10) / 10;
			return {
				...b,
				tamperedOriginalKwh: b.data.kwh,
				data: {
					...b.data,
					kwh: altered
				}
			};
		}));
	}, []);
	const restore = (0, import_react.useCallback)((id) => {
		setChain((c) => c.map((b) => {
			if (b.data.id !== id || b.tamperedOriginalKwh === void 0) return b;
			const { tamperedOriginalKwh, ...rest } = b;
			return {
				...rest,
				data: {
					...b.data,
					kwh: tamperedOriginalKwh
				}
			};
		}));
	}, []);
	const resetDemo = (0, import_react.useCallback)(async () => {
		setChain(await buildSeedChain());
		setError(null);
	}, []);
	const findBlock = (0, import_react.useCallback)((query) => {
		const q = query.trim().toLowerCase().replace(/^0x/, "");
		if (!q) return void 0;
		return chain.find((b) => b.data.verificationCode.toLowerCase() === q || b.data.id.toLowerCase() === q || b.hash === q);
	}, [chain]);
	const value = (0, import_react.useMemo)(() => ({
		ready,
		error,
		chain,
		checks,
		statusOf,
		addRecord,
		tamper,
		restore,
		resetDemo,
		findBlock
	}), [
		ready,
		error,
		chain,
		checks,
		statusOf,
		addRecord,
		tamper,
		restore,
		resetDemo,
		findBlock
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value,
		children
	});
}
function useLedger() {
	const c = (0, import_react.useContext)(Ctx);
	if (!c) throw new Error("useLedger must be inside LedgerProvider");
	return c;
}
function customerOf(id) {
	return CUSTOMERS.find((c) => c.id === id);
}
function formatKwh(n) {
	return `${n.toLocaleString("id-ID", { maximumFractionDigits: 1 })} kWh`;
}
function formatPeriod(p) {
	const [y, m] = p.split("-").map(Number);
	return new Date(y, m - 1, 1).toLocaleDateString("id-ID", {
		month: "short",
		year: "numeric"
	});
}
function formatDateTime(iso) {
	return new Date(iso).toLocaleString("id-ID", {
		dateStyle: "medium",
		timeStyle: "short"
	});
}
function aggregateByPeriod(blocks) {
	const map = /* @__PURE__ */ new Map();
	for (const b of blocks) map.set(b.data.period, (map.get(b.data.period) ?? 0) + b.data.kwh);
	return [...map.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([period, kwh]) => ({
		period,
		label: formatPeriod(period),
		kwh: Math.round(kwh * 10) / 10
	}));
}
//#endregion
export { checkChain as a, formatDateTime as c, makeVerificationCode as d, sha256 as f, aggregateByPeriod as i, formatKwh as l, useLedger as m, GENESIS_PREV as n, createBlock as o, txHash as p, LedgerProvider as r, customerOf as s, CUSTOMERS as t, formatPeriod as u };
