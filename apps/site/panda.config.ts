import { defineConfig } from "@pandacss/dev";

import { hylePreset } from "../../packages/ui/panda/preset-hyle";

// Only the styles of the Panda components: the site itself is written in Tailwind.
export default defineConfig({
  preflight: false,
  presets: [hylePreset],
  include: ["../../packages/ui/panda/components/**/*.{ts,tsx}"],
  jsxFramework: "react",
  outdir: "../../packages/ui/panda/styled-system",
  outExtension: "js",
});
