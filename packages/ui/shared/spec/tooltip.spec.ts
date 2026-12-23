/** Tooltip — Park slot recipe `tooltip` over Ark's `Tooltip`. */
import { defineSpec } from "./common";

export const tooltipSpec = defineSpec({
  name: "tooltip",
  parkRecipe: "tooltip",
  slots: ["content"],
  variants: {},
  defaultVariants: {},
  colorPalette: null,
  states: ["open", "closed"],
});
