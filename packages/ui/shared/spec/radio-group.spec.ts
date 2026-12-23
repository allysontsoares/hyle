/** Radio group — Park slot recipe `radioGroup` over Ark's `RadioGroup`. */
import { defineSpec } from "./common";

export const radioGroupSpec = defineSpec({
  name: "radio-group",
  parkRecipe: "radioGroup",
  slots: ["root", "label", "item", "itemControl", "itemText"],
  variants: { size: ["sm", "md", "lg"] },
  defaultVariants: { size: "md" },
  colorPalette: "accent",
  states: ["disabled", "checked", "hover"],
});
export const RADIO_GROUP_SIZES = radioGroupSpec.variants.size;
export type RadioGroupSize = (typeof RADIO_GROUP_SIZES)[number];
