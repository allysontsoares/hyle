import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const uiRoot = path.resolve(__dirname, "../../packages/ui");

export default defineConfig({
  resolve: {
    alias: [{ find: /^@hyle-ui\/react\/(.*)/, replacement: `${uiRoot}/$1` }],
  },
  plugins: [react()],
  server: { fs: { allow: [path.resolve(__dirname, "../..")] } },
});
