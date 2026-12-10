/** Badge — Park recipe `badge`. */
import { defineSpec, type ColorPalette } from "./common";

export const badgeSpec = defineSpec({
  name: "badge",
  parkRecipe: "badge",
  variants: { variant: ["solid", "subtle", "outline"], size: ["sm", "md", "lg"] },
  defaultVariants: { variant: "subtle", size: "md" },
  colorPalette: "accent",
  states: [],
});

export const BADGE_VARIANTS = badgeSpec.variants.variant;
export const BADGE_SIZES = badgeSpec.variants.size;
export type BadgeVariant = (typeof BADGE_VARIANTS)[number];
export type BadgeSize = (typeof BADGE_SIZES)[number];

export interface BadgeSpecProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  colorPalette?: ColorPalette;
}
