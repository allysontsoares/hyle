/** Choices of a theme, by name only: safe to import in a client bundle. */
import type { Scale } from "./scale-names";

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
