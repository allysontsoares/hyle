/** Pin input — Park slot recipe `pinInput` over Ark's `PinInput`, with Hylē's input. */
import { defineSpec } from "./common";

export const pinInputSpec = defineSpec({
  name: "pin-input",
  parkRecipe: "pinInput",
  slots: ["root", "label", "control", "input"],
  variants: { size: ["xs", "sm", "md", "lg", "xl", "2xl"] },
  defaultVariants: { size: "md" },
  colorPalette: null,
  states: [],
});
export const PIN_INPUT_SIZES = pinInputSpec.variants.size;
export type PinInputSize = (typeof PIN_INPUT_SIZES)[number];
