import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./supabase-B5NS2vKN.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as useAuth } from "./AuthProvider-BOg_acFN.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { a as DialogOverlay$1, c as DialogTrigger$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { t as Button } from "./button-WIGrqYDG.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as X, p as Plus } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { d as makeVerificationCode, n as GENESIS_PREV, o as createBlock } from "./store-DGo1aODC.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { t as Label$1 } from "../_libs/radix-ui__react-label.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AddConsumptionModal-CyU34Zxv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Dialog = Dialog$1;
var DialogTrigger = DialogTrigger$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
var Label = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label$1, {
	ref,
	className: cn(labelVariants(), className),
	...props
}));
Label.displayName = Label$1.displayName;
var MAX_KWH = 1e5;
function validateConsumption(input) {
	const errors = {};
	if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(input.period)) errors.period = "Pilih periode yang valid (bulan & tahun).";
	const raw = input.kwh.trim().replace(",", ".");
	const kwh = Number(raw);
	if (!raw || !/^\d+(\.\d{1,2})?$/.test(raw) || !Number.isFinite(kwh)) errors.kwh = "Masukkan angka positif, maksimal 2 desimal.";
	else if (kwh <= 0) errors.kwh = "Konsumsi harus lebih dari 0 kWh.";
	else if (kwh > 1e5) errors.kwh = `Konsumsi maksimal ${MAX_KWH.toLocaleString("id-ID")} kWh.`;
	return {
		ok: Object.keys(errors).length === 0,
		errors,
		kwh
	};
}
function AddConsumptionModal() {
	const { user } = useAuth();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [customers, setCustomers] = (0, import_react.useState)([]);
	const [customerId, setCustomerId] = (0, import_react.useState)("");
	const [period, setPeriod] = (0, import_react.useState)("");
	const [kwh, setKwh] = (0, import_react.useState)("");
	const [errors, setErrors] = (0, import_react.useState)({});
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [loadingCustomers, setLoadingCustomers] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		let active = true;
		async function loadCustomers() {
			setLoadingCustomers(true);
			const { data, error } = await supabase.from("customers").select("id, name, meter_id").order("name", { ascending: true });
			if (!active) return;
			if (error) {
				toast.error("Gagal mengambil data pelanggan", { description: error.message });
				setCustomers([]);
			} else {
				const list = data ?? [];
				setCustomers(list);
				if (list.length > 0) setCustomerId(list[0].id);
			}
			setLoadingCustomers(false);
		}
		loadCustomers();
		return () => {
			active = false;
		};
	}, []);
	const submit = async (e) => {
		e.preventDefault();
		const result = validateConsumption({
			period,
			kwh
		});
		setErrors(result.errors);
		if (!result.ok) {
			toast.error("Periksa kembali isian form");
			return;
		}
		if (!customerId) {
			toast.error("Pilih pelanggan terlebih dahulu");
			return;
		}
		if (!user) {
			toast.error("Sesi login tidak ditemukan. Silakan login kembali.");
			return;
		}
		const selectedCustomer = customers.find((customer) => customer.id === customerId);
		if (!selectedCustomer) {
			toast.error("Data pelanggan tidak ditemukan");
			return;
		}
		setSaving(true);
		try {
			const { data: lastRecord, error: lastRecordError } = await supabase.from("energy_records").select("block_index, hash").order("block_index", { ascending: false }).limit(1).maybeSingle();
			if (lastRecordError) throw new Error(`Gagal mengambil blok terakhir: ${lastRecordError.message}`);
			const nextIndex = lastRecord ? lastRecord.block_index + 1 : 0;
			const previousHash = lastRecord ? lastRecord.hash : GENESIS_PREV;
			const id = crypto.randomUUID();
			const recordedAt = (/* @__PURE__ */ new Date()).toISOString();
			const record = {
				id,
				meterId: selectedCustomer.meter_id,
				customerId: selectedCustomer.id,
				period,
				kwh: result.kwh,
				recordedAt,
				verificationCode: makeVerificationCode(id + recordedAt)
			};
			const block = await createBlock(nextIndex, record, previousHash);
			const { error: insertError } = await supabase.from("energy_records").insert({
				id: block.data.id,
				customer_id: selectedCustomer.id,
				period: block.data.period,
				kwh: block.data.kwh,
				recorded_at: block.data.recordedAt,
				verification_code: block.data.verificationCode,
				block_index: block.index,
				previous_hash: block.previousHash,
				hash: block.hash,
				created_by: user.id
			});
			if (insertError) throw new Error(insertError.message);
			toast.success("Catatan berhasil disimpan ke Supabase", { description: `Kode verifikasi: ${block.data.verificationCode}` });
			setOpen(false);
			setPeriod("");
			setKwh("");
			setErrors({});
		} catch (err) {
			toast.error("Gagal menambahkan catatan", { description: err instanceof Error ? err.message : "Terjadi kesalahan saat menyimpan data." });
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), "Tambah Catatan"] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Tambah catatan konsumsi" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Catatan akan disimpan ke Supabase dengan kode verifikasi dan hash SHA-256 yang terhubung ke blok sebelumnya." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "space-y-4",
			noValidate: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Pelanggan / Meter" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: customerId,
							onValueChange: setCustomerId,
							disabled: loadingCustomers || customers.length === 0 || saving,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: loadingCustomers ? "Memuat pelanggan..." : "Pilih pelanggan" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: customers.map((customer) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
								value: customer.id,
								children: [
									customer.name,
									" · ",
									customer.meter_id
								]
							}, customer.id)) })]
						}),
						!loadingCustomers && customers.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-destructive",
							children: "Belum ada data pelanggan. Tambahkan pelanggan terlebih dahulu."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "period",
							children: "Periode pencatatan"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "period",
							type: "month",
							value: period,
							onChange: (e) => setPeriod(e.target.value),
							max: "2099-12",
							disabled: saving
						}),
						errors.period && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-destructive",
							children: errors.period
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "kwh",
							children: "Konsumsi energi (kWh)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "kwh",
							inputMode: "decimal",
							value: kwh,
							onChange: (e) => setKwh(e.target.value),
							placeholder: "cth. 245.5",
							disabled: saving
						}),
						errors.kwh && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-destructive",
							children: errors.kwh
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "outline",
					onClick: () => setOpen(false),
					disabled: saving,
					children: "Batal"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: saving || loadingCustomers || customers.length === 0,
					children: saving ? "Menyimpan..." : "Simpan & Hash"
				})] })
			]
		})] })]
	});
}
//#endregion
export { AddConsumptionModal as t };
