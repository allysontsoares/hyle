/**
 * Hylē preset for Panda CSS, generated from the canonical tokens in `shared/tokens`.
 *
 * Every variable of `createTokenVars()` becomes a Panda token whose CSS variable has the
 * same name and value as in the Tailwind theme: static values are `tokens`, variables that
 * change under `.dark` are `semanticTokens` with a `_dark` condition.
 */
import { definePreset } from "@pandacss/dev";

import { COLOR_PALETTES } from "../shared/spec/common";
import { createTokenVars, DEFAULT_THEME, keyframes, type ThemeConfig } from "../shared/tokens";

type TokenTree = { [key: string]: TokenTree | { value: unknown } };

/** CSS variable prefix → Panda token category. Breakpoints are handled separately. */
const CATEGORIES: Record<string, string> = {
  colors: "colors",
  spacing: "spacing",
  sizes: "sizes",
  radii: "radii",
  fonts: "fonts",
  "font-sizes": "fontSizes",
  "font-weights": "fontWeights",
  "line-heights": "lineHeights",
  "letter-spacings": "letterSpacings",
  shadows: "shadows",
  durations: "durations",
  easings: "easings",
  animations: "animations",
  "z-index": "zIndex",
  borders: "borders",
  blurs: "blurs",
};

const PREFIXES = Object.keys(CATEGORIES).sort((a, b) => b.length - a.length);

/** `--colors-bg-default` → [`colors`, [`bg`, `default`]]; `--spacing-0\.5` → [`spacing`, [`0.5`]]. */
function tokenPath(name: string): [string, string[]] | undefined {
  const bare = name.slice(2);
  const prefix = PREFIXES.find((p) => bare.startsWith(`${p}-`));
  if (!prefix) return undefined;
  const rest = bare.slice(prefix.length + 1).replace(/\\\./g, ".");
  // Colors are nested so Panda's virtual `colorPalette` can address `<palette>.default`, `.9`…
  return [CATEGORIES[prefix] ?? prefix, prefix === "colors" ? rest.split("-") : [rest]];
}

function setToken(tree: TokenTree, path: string[], value: unknown): void {
  let node = tree;
  path.forEach((segment, index) => {
    const last = index === path.length - 1;
    const existing = node[segment];
    if (last) {
      if (existing && !("value" in existing)) (existing as TokenTree).DEFAULT = { value };
      else node[segment] = { value };
      return;
    }
    if (!existing) node[segment] = {};
    else if ("value" in existing) node[segment] = { DEFAULT: existing };
    node = node[segment] as TokenTree;
  });
}

export function createHylePreset(config: ThemeConfig = DEFAULT_THEME) {
  const { base, dark } = createTokenVars(config);
  const tokens: Record<string, TokenTree> = {};
  const semanticTokens: Record<string, TokenTree> = {};
  const breakpoints: Record<string, string> = {};

  for (const [name, value] of Object.entries(base)) {
    if (name.startsWith("--breakpoints-")) {
      breakpoints[name.slice("--breakpoints-".length)] = value;
      continue;
    }
    // Panda derives `sizes.breakpoint-*` from the breakpoints itself.
    if (name.startsWith("--sizes-breakpoint-")) continue;
    const target = tokenPath(name);
    if (!target) throw new Error(`No Panda token category for ${name}`);
    const [category, path] = target;
    const darkValue = dark[name];
    if (darkValue === undefined) {
      setToken((tokens[category] ??= {}), path, value);
    } else {
      setToken((semanticTokens[category] ??= {}), path, { base: value, _dark: darkValue });
    }
  }

  for (const name of Object.keys(dark)) {
    if (!(name in base)) throw new Error(`Dark-only variable has no base value: ${name}`);
  }

  return definePreset({
    name: "hyle",
    conditions: {
      extend: {
        dark: ".dark &",
      },
    },
    // Components pick a palette at runtime (`css({ colorPalette })`): emit every palette.
    staticCss: {
      css: [{ properties: { colorPalette: [...COLOR_PALETTES] } }],
    },
    theme: {
      extend: {
        breakpoints,
        tokens,
        semanticTokens,
        keyframes,
      },
    },
  });
}

export const hylePreset = createHylePreset();

export default hylePreset;
