/**
 * Theme layer: which Radix scales play the `accent` and `gray` roles, and the radius preset.
 *
 * Ported from Park UI's `theme-builder.ts` (@park-ui/tailwind-plugin 0.20.1):
 * - `accent-N` / `gray-N` point at the chosen scale's switching variables (layer 2);
 * - colored accents use `accent-9/10/a11` for default/emphasized/text, with white text on
 *   solid fills, except bright scales (amber, lime, mint, sky, yellow) that use `gray-light-12`;
 * - the `neutral` accent keeps Park's base values (black/white solids);
 * - radius presets map the `l1/l2/l3` layers onto the radii scale.
 *
 * Dark mode keeps what the Park CSS does under `.dark`: the accent role points at the
 * neutral scale (white solids, black text), whatever accent is configured. The gray role
 * follows the configured gray scale through layer 2.
 */
import { parkAccentDark, parkColors, parkKeyframes, parkTokens } from "./park.generated";
import { modeScaleVars, rawScaleVars, STEP_KEYS, type Scale } from "./scales";
import type { Keyframes, ModeVars, VarMap } from "./types";

export const ACCENT_COLORS = [
  "neutral",
  "amber",
  "blue",
  "bronze",
  "brown",
  "crimson",
  "cyan",
  "gold",
  "grass",
  "green",
  "indigo",
  "iris",
  "jade",
  "lime",
  "mint",
  "orange",
  "pink",
  "plum",
  "purple",
  "red",
  "ruby",
  "sky",
  "teal",
  "tomato",
  "violet",
  "yellow",
] as const satisfies readonly Scale[];

export const GRAY_COLORS = [
  "neutral",
  "mauve",
  "olive",
  "sage",
  "sand",
  "slate",
] as const satisfies readonly Scale[];

export const BORDER_RADII = ["none", "xs", "sm", "md", "lg", "xl", "2xl"] as const;

export type AccentColor = (typeof ACCENT_COLORS)[number];
export type GrayColor = (typeof GRAY_COLORS)[number];
export type BorderRadius = (typeof BORDER_RADII)[number];

export interface ThemeConfig {
  accentColor: AccentColor;
  grayColor: GrayColor;
  borderRadius: BorderRadius;
}

/** Hylē's default theme. */
export const DEFAULT_THEME: ThemeConfig = {
  accentColor: "indigo",
  grayColor: "neutral",
  borderRadius: "sm",
};

/** The theme the Park UI reference CSS was generated with; used by the token tests. */
export const PARK_REFERENCE_THEME: ThemeConfig = {
  accentColor: "cyan",
  grayColor: "neutral",
  borderRadius: "sm",
};

const BRIGHT_ACCENTS: readonly AccentColor[] = ["amber", "lime", "mint", "sky", "yellow"];

const RADIUS_LAYERS: Record<BorderRadius, [string, string, string]> = {
  none: ["none", "none", "none"],
  xs: ["2xs", "xs", "sm"],
  sm: ["xs", "sm", "md"],
  md: ["sm", "md", "lg"],
  lg: ["md", "lg", "xl"],
  xl: ["lg", "xl", "2xl"],
  "2xl": ["xl", "2xl", "3xl"],
};

function roleVars(role: "accent" | "gray", scale: Scale): VarMap {
  const vars: VarMap = {};
  for (const key of STEP_KEYS) vars[`--colors-${role}-${key}`] = `var(--colors-${scale}-${key})`;
  return vars;
}

/** Variables that depend on the theme config (roles, accent semantics, radius layers). */
export function createThemeVars(config: ThemeConfig): ModeVars {
  const base: VarMap = {
    ...roleVars("accent", config.accentColor),
    ...roleVars("gray", config.grayColor),
  };

  if (config.accentColor !== "neutral") {
    base["--colors-accent-fg"] = BRIGHT_ACCENTS.includes(config.accentColor)
      ? "var(--colors-gray-light-12)"
      : "var(--colors-white)";
    base["--colors-accent-default"] = "var(--colors-accent-9)";
    base["--colors-accent-emphasized"] = "var(--colors-accent-10)";
    base["--colors-accent-text"] = "var(--colors-accent-a11)";
  }

  const [l1, l2, l3] = RADIUS_LAYERS[config.borderRadius];
  base["--radii-l1"] = `var(--radii-${l1})`;
  base["--radii-l2"] = `var(--radii-${l2})`;
  base["--radii-l3"] = `var(--radii-${l3})`;

  return { base, dark: { ...parkAccentDark } };
}

/**
 * The complete, canonical variable set for a theme: raw scales, mode switches, Park's
 * semantic and non-color tokens, and the theme layer. Both engines are generated from this.
 */
export function createTokenVars(config: ThemeConfig = DEFAULT_THEME): ModeVars {
  const theme = createThemeVars(config);
  return {
    base: {
      ...rawScaleVars(),
      ...modeScaleVars("light"),
      ...parkColors.base,
      ...parkTokens.base,
      ...theme.base,
    },
    dark: {
      ...modeScaleVars("dark"),
      ...parkColors.dark,
      ...parkTokens.dark,
      ...theme.dark,
    },
  };
}

export const keyframes: Keyframes = parkKeyframes;
