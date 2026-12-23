/** Popover — Park slot recipe `popover` over Ark's `Popover`. */
import { defineSpec } from "./common";

export const popoverSpec = defineSpec({
  name: "popover",
  parkRecipe: "popover",
  slots: ["positioner", "content", "arrow", "arrowTip", "title", "description", "closeTrigger"],
  variants: {},
  defaultVariants: {},
  colorPalette: null,
  states: ["open", "closed", "hidden"],
});
