/** Button and IconButton — Park recipes `button` / `iconButton` (icon button = button with no inline padding). */
import { defineSpec, type ColorPalette } from "./common";

const variants = {
  variant: ["solid", "outline", "ghost", "link", "subtle"],
  size: ["xs", "sm", "md", "lg", "xl", "2xl"],
} as const;

export const buttonSpec = defineSpec({
  name: "button",
  parkRecipe: "button",
  variants,
  defaultVariants: { variant: "solid", size: "md" },
  colorPalette: null,
  variantPalettes: {
    variant: { solid: "accent", outline: "gray", ghost: "gray", subtle: "gray" },
  },
  states: ["disabled", "focusVisible", "hover", "selected", "hidden"],
});

export const iconButtonSpec = defineSpec({
  ...buttonSpec,
  name: "icon-button",
  parkRecipe: "iconButton",
});

export const BUTTON_VARIANTS = variants.variant;
export const BUTTON_SIZES = variants.size;
export type ButtonVariant = (typeof BUTTON_VARIANTS)[number];
export type ButtonSize = (typeof BUTTON_SIZES)[number];

export interface ButtonSpecProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  colorPalette?: ColorPalette;
  disabled?: boolean;
}
