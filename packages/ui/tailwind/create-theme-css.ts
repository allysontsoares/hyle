/**
 * Tailwind CSS v4 theme, generated from the canonical tokens in `shared/tokens`.
 *
 * - `:where(:root, :host)` and `.dark` declare the same variables, with the same values,
 *   as the Panda preset's tokens layer (Park UI names: `--colors-*`, `--radii-*`…).
 * - `@theme inline` maps Tailwind's namespaces onto them (`bg-accent-default`,
 *   `rounded-l2`, `shadow-md`…). The default theme is reset so the vocabulary is Park's.
 * - Spacing uses Tailwind's multiplier: every Park spacing step is a multiple of 0.25rem.
 */
import {
  createTokenVars,
  DEFAULT_THEME,
  keyframes,
  type ThemeConfig,
  type VarMap,
} from "../shared/tokens";

/** Park variable prefix → Tailwind theme namespace. */
const NAMESPACES: [park: string, tailwind: string][] = [
  ["colors", "color"],
  ["radii", "radius"],
  ["shadows", "shadow"],
  ["font-sizes", "text"],
  ["fonts", "font"],
  ["font-weights", "font-weight"],
  ["line-heights", "leading"],
  ["letter-spacings", "tracking"],
  ["easings", "ease"],
  ["animations", "animate"],
  ["blurs", "blur"],
  ["sizes", "container"],
];

const SPACING_UNIT = "0.25rem";

function themeMapping(base: VarMap): string[] {
  const lines: string[] = [];
  for (const name of Object.keys(base)) {
    const bare = name.slice(2);
    const match = NAMESPACES.find(([park]) => bare.startsWith(`${park}-`));
    if (!match) continue;
    const [park, tailwind] = match;
    const key = bare.slice(park.length + 1);
    // Raw light/dark scale values stay variables only; utilities use the switching layer.
    if (park === "colors" && /-(light|dark)-a?\d+$/.test(key)) continue;
    // Numeric sizes come from the spacing multiplier; breakpoint sizes are not containers.
    if (park === "sizes" && (/^[\d\\.]+$/.test(key) || key.startsWith("breakpoint-"))) continue;
    lines.push(`--${tailwind}-${key}: var(${name});`);
  }
  return lines;
}

function block(selector: string, declarations: string[]): string {
  return `${selector} {\n${declarations.map((d) => `  ${d}`).join("\n")}\n}`;
}

function declarations(vars: VarMap): string[] {
  return Object.entries(vars).map(([name, value]) => `${name}: ${value};`);
}

export function createTailwindThemeCss(config: ThemeConfig = DEFAULT_THEME): string {
  const { base, dark } = createTokenVars(config);

  const breakpoints = Object.entries(base)
    .filter(([name]) => name.startsWith("--breakpoints-"))
    .map(([name, value]) => `--breakpoint-${name.slice("--breakpoints-".length)}: ${value};`);

  const keyframeBlocks = Object.entries(keyframes).map(([name, steps]) =>
    block(
      `@keyframes ${name}`,
      Object.entries(steps).map(
        ([step, decls]) =>
          `${step} { ${Object.entries(decls)
            .map(([prop, value]) => `${prop}: ${value};`)
            .join(" ")} }`,
      ),
    ),
  );

  return [
    "/**",
    " * Hylē theme for Tailwind CSS v4 — generated from packages/ui/shared/tokens.",
    " * Do not edit by hand: run `bun run generate:tokens` in packages/ui.",
    " * Tokens derived from Park UI and Radix Colors (MIT).",
    " */",
    "",
    "@custom-variant dark (&:where(.dark, .dark *));",
    "",
    block("@theme", ["--*: initial;", `--spacing: ${SPACING_UNIT};`, ...breakpoints]),
    "",
    block("@theme inline", themeMapping(base)),
    "",
    block(":where(:root, :host)", declarations(base)),
    "",
    block(".dark", declarations(dark)),
    "",
    ...keyframeBlocks.flatMap((b) => [b, ""]),
  ].join("\n");
}
