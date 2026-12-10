import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  preflight: true,
  // The Hylē preset (generated from shared/tokens) replaces preset-panda in stage 2.
  presets: ["@pandacss/preset-panda"],
  include: ["./components/**/*.{ts,tsx}", "../../../apps/playground-panda/src/**/*.{ts,tsx}"],
  exclude: [],
  jsxFramework: "react",
  outdir: "styled-system",
  outExtension: "js",
});
