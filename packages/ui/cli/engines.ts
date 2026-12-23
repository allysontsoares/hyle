/** Text edits that wire an engine into the consumer's files. Pure, so they are easy to test. */
import type { ThemeConfig } from "../shared/tokens/theme";
import { relativeSpecifier, type HyleConfig } from "./layout";
import type { Engine } from "./registry";

export const POSTCSS_PLUGINS: Record<Engine, string> = {
  panda: "@pandacss/dev/postcss",
  tailwind: "@tailwindcss/postcss",
};

const PANDA_LAYERS = "@layer reset, base, tokens, recipes, utilities;";
const TAILWIND_IMPORT = /@import\s+["']tailwindcss["'][^;]*;/;

/**
 * An unlayered `* { margin: 0; padding: 0 }` (as in create-next-app without Tailwind) beats
 * every layered style, so the components would lose their padding: move it into a layer.
 */
function layerUniversalReset(css: string): string {
  return css.replace(
    /^\*(?:\s*,\s*\*?::?[\w-]+)*\s*\{[^}]*\}/gm,
    (rule) => `@layer base {\n${rule.replace(/^/gm, "  ")}\n}`,
  );
}

export function wireGlobalCss(css: string, cssFile: string, config: HyleConfig): string {
  const layered = layerUniversalReset(css);
  if (config.engine === "panda") {
    return layered.includes(PANDA_LAYERS) ? layered : `${PANDA_LAYERS}\n\n${layered}`;
  }
  const themeImport = `@import "${relativeSpecifier(cssFile, `${config.themeDir}/theme.css`)}";`;
  if (layered.includes(themeImport)) return layered;
  return TAILWIND_IMPORT.test(layered)
    ? layered.replace(TAILWIND_IMPORT, (statement) => `${statement}\n${themeImport}`)
    : `@import "tailwindcss";\n${themeImport}\n\n${layered}`;
}

export function createPostcssConfig(engine: Engine): string {
  return `const config = {
  plugins: {
    "${POSTCSS_PLUGINS[engine]}": {},
  },
};

export default config;
`;
}

const createPresetCall = ({ accentColor, grayColor, borderRadius }: ThemeConfig) =>
  `createHylePreset({
      accentColor: "${accentColor}",
      grayColor: "${grayColor}",
      borderRadius: "${borderRadius}",
    })`;

export function createPandaConfig(config: HyleConfig, srcDir: string): string {
  const include = srcDir
    ? [`./${srcDir}/**/*.{js,jsx,ts,tsx}`]
    : ["app", "pages", "components"].map((dir) => `./${dir}/**/*.{js,jsx,ts,tsx}`);
  return `import { defineConfig } from "@pandacss/dev";

import { createHylePreset } from "./${config.themeDir}/preset-hyle";

export default defineConfig({
  preflight: true,
  // Listing presets replaces Panda's default one: Hylē's tokens are the whole theme.
  presets: [
    ${createPresetCall(config.theme)},
  ],
  include: [${include.map((glob) => `"${glob}"`).join(", ")}],
  outdir: "${config.styledSystemDir}",
  outExtension: "js",
});
`;
}

/** Update the theme in a config that already uses the preset; `undefined` when it does not. */
export function updatePandaConfig(content: string, theme: ThemeConfig): string | undefined {
  const call = /createHylePreset\((?:\{[^}]*\})?\)/;
  return call.test(content) ? content.replace(call, () => createPresetCall(theme)) : undefined;
}

export function pandaOutdir(content: string): string | undefined {
  return /\boutdir:\s*["'](?:\.\/)?([^"']+)["']/.exec(content)?.[1];
}
