/** Switch — Park slot recipe `switchRecipe` over Ark's `Switch`. */
import { defineSpec } from "./common";

export const switchSpec = defineSpec({
  name: "switch",
  parkRecipe: "switchRecipe",
  slots: ["root", "control", "thumb", "label"],
  variants: { size: ["sm", "md", "lg"] },
  defaultVariants: { size: "md" },
  colorPalette: "accent",
  states: ["checked"],
});
export const SWITCH_SIZES = switchSpec.variants.size;
export type SwitchSize = (typeof SWITCH_SIZES)[number];
