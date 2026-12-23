/**
 * Tailwind CSS v4 theme, generated from the canonical tokens in `shared/tokens`.
 *
 * - `:where(:root, :host)` and `.dark` declare the same variables, with the same values,
 *   as the Panda preset's tokens layer (Park UI names: `--colors-*`, `--radii-*`…).
 * - `@theme inline` maps Tailwind's namespaces onto them (`bg-accent-default`,
 *   `rounded-l2`, `shadow-md`…). Tailwind's default theme is reset, so the vocabulary is
 *   Park's, except its colors: apps that already use `bg-zinc-50` keep working.
 * - Spacing uses Tailwind's multiplier: every Park spacing step is a multiple of 0.25rem.
 * - State variants (`hover:`, `disabled:`, `selected:`…) use Panda's condition selectors,
 *   read from `@pandacss/preset-base`, so both engines match the same elements.
 * - `palette-<name>` utilities set `--colors-color-palette-*` like Panda's `colorPalette`;
 *   `bg-palette-default` and friends read them.
 */
import { preset as pandaBase } from "@pandacss/preset-base";

import { COLOR_PALETTES, STATE_SELECTORS } from "../shared/spec/common";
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

/** Tailwind's default namespaces that Hylē replaces: all of them but `--color-*`. */
const RESET_NAMESPACES = [
  "animate",
  "aspect",
  "blur",
  "breakpoint",
  "container",
  "default",
  "drop-shadow",
  "ease",
  "font",
  "inset-shadow",
  "leading",
  "perspective",
  "radius",
  "shadow",
  "text",
  "tracking",
];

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

/** Steps and semantic keys a palette exposes (`bg-palette-default`, `border-palette-a8`…). */
const PALETTE_KEYS = [
  ...Array.from({ length: 12 }, (_, i) => String(i + 1)),
  ...Array.from({ length: 12 }, (_, i) => `a${i + 1}`),
  "default",
  "emphasized",
  "fg",
  "text",
];

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** `@custom-variant` for each spec state, with Panda's selector for that condition. */
function stateVariants(): string[] {
  const conditions = pandaBase.conditions as Record<string, string>;
  return Object.keys(STATE_SELECTORS).map((state) => {
    const selector = conditions[state];
    if (!selector) throw new Error(`Panda has no condition for state "${state}"`);
    return `@custom-variant ${kebab(state)} (${selector});`;
  });
}

/** `palette-<name>`: every `--colors-<name>-*` token re-exposed as `--colors-color-palette-*`. */
function paletteUtilities(base: VarMap): string[] {
  return COLOR_PALETTES.map((palette) => {
    const prefix = `--colors-${palette}-`;
    const decls = Object.keys(base)
      .filter((name) => name.startsWith(prefix))
      .map((name) => `--colors-color-palette-${name.slice(prefix.length)}: var(${name});`);
    return block(`@utility palette-${palette}`, decls);
  });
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
    " * Hylē theme for Tailwind CSS v4 — generated, do not edit by hand.",
    " * Change it with `hyle init --accent <scale> --gray <scale> --radius <size>`",
    " * (in Hylē's own repository: `bun run generate:tokens` in packages/ui).",
    " * Tokens derived from Park UI and Radix Colors (MIT).",
    " */",
    "",
    "@custom-variant dark (&:where(.dark, .dark *));",
    ...stateVariants(),
    "",
    `@source inline("palette-{${COLOR_PALETTES.join(",")}}");`,
    "",
    block("@theme", [
      ...RESET_NAMESPACES.map((namespace) => `--${namespace}-*: initial;`),
      `--spacing: ${SPACING_UNIT};`,
      ...breakpoints,
    ]),
    "",
    block("@theme inline", [
      ...themeMapping(base),
      ...PALETTE_KEYS.map((key) => `--color-palette-${key}: var(--colors-color-palette-${key});`),
    ]),
    "",
    ...paletteUtilities(base).flatMap((b) => [b, ""]),
    "",
    block(":where(:root, :host)", declarations(base)),
    "",
    block(".dark", declarations(dark)),
    "",
    ...keyframeBlocks.flatMap((b) => [b, ""]),
    // Panda's preflight placeholder, through a custom property: Tailwind's own
    // `color-mix(currentcolor …)` is not recomputed by Chrome when `.dark` toggles.
    block("@layer base", [
      "::placeholder { --placeholder-fallback: color-mix(in oklab, currentcolor 50%, transparent); color: var(--global-color-placeholder, var(--placeholder-fallback)); }",
    ]),
    "",
  ].join("\n");
}
