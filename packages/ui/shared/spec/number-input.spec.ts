/** Number input — Park slot recipe `numberInput` over Ark's `NumberInput`. */
import { defineSpec } from "./common";

export const numberInputSpec = defineSpec({
  name: "number-input",
  parkRecipe: "numberInput",
  slots: ["root", "label", "control", "input", "incrementTrigger", "decrementTrigger"],
  variants: { size: ["md", "lg", "xl"] },
  defaultVariants: { size: "md" },
  colorPalette: "accent",
  states: ["hidden", "disabled", "hover"],
});
export const NUMBER_INPUT_SIZES = numberInputSpec.variants.size;
export type NumberInputSize = (typeof NUMBER_INPUT_SIZES)[number];
