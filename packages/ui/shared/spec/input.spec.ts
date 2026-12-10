/** Input — Park recipe `input`. */
import { defineSpec } from "./common";

export const inputSpec = defineSpec({
  name: "input",
  parkRecipe: "input",
  variants: { size: ["2xs", "xs", "sm", "md", "lg", "xl", "2xl"] },
  defaultVariants: { size: "md" },
  colorPalette: "accent",
  states: ["disabled", "focus"],
});

export const INPUT_SIZES = inputSpec.variants.size;
export type InputSize = (typeof INPUT_SIZES)[number];

export interface InputSpecProps {
  size?: InputSize;
  disabled?: boolean;
}
