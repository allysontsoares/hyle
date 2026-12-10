import { defineConfig } from "@pandacss/dev";

import { hylePreset } from "./preset-hyle";

export default defineConfig({
  preflight: true,
  // Listing presets replaces preset-panda: Park UI's tokens are the whole theme.
  // preset-base (utilities, conditions) is always injected.
  presets: [hylePreset],
  include: ["./components/**/*.{ts,tsx}", "../../../apps/playground-panda/src/**/*.{ts,tsx}"],
  exclude: [],
  jsxFramework: "react",
  outdir: "styled-system",
  outExtension: "js",
});
