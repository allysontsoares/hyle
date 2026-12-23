/** Toast — Park slot recipe `toast` over Ark's `Toast`. */
import { defineSpec } from "./common";

export const toastSpec = defineSpec({
  name: "toast",
  parkRecipe: "toast",
  slots: ["root", "title", "description", "actionTrigger", "closeTrigger", "group"],
  variants: {},
  defaultVariants: {},
  colorPalette: null,
  states: ["open", "closed"],
});
