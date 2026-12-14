
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";

const require = createRequire(import.meta.url);

const rpcWebSocketsBrowserPath = resolve(
  dirname(require.resolve("rpc-websockets")),
  "index.browser.mjs"
);

export default defineConfig({
  vite: {
    resolve: {
      alias: [
        {
          find: /^rpc-websockets$/,
          replacement: rpcWebSocketsBrowserPath,
        },
      ],
    },
  },

  tanstackStart: {
    server: { entry: "server" },
  },
});
