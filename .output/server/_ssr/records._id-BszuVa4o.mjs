import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/records._id-BszuVa4o.js
var $$splitComponentImporter = () => import("./records._id-bgYKJ8AE.mjs");
var Route = createFileRoute("/records/$id")({
	head: ({ params }) => ({ meta: [
		{ title: `Catatan ${params.id} — Energy Ledger` },
		{
			name: "description",
			content: `Detail catatan konsumsi energi ${params.id}.`
		},
		{
			property: "og:title",
			content: `Catatan ${params.id} — Energy Ledger`
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
