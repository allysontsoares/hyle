/** Checkbox — Park slot recipe `checkbox` over Ark's `Checkbox`. */
import { defineSpec } from "./common";

export const checkboxSpec = defineSpec({
  name: "checkbox",
  parkRecipe: "checkbox",
  slots: ["root", "control", "label"],
  variants: { size: ["sm", "md", "lg"] },
  defaultVariants: { size: "md" },
  colorPalette: "accent",
  states: ["checked", "hover", "indeterminate", "focusVisible"],
});
export const CHECKBOX_SIZES = checkboxSpec.variants.size;
export type CheckboxSize = (typeof CHECKBOX_SIZES)[number];
