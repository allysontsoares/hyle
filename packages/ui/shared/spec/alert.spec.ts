/** Alert — Park slot recipe `alert` on native elements. */
import { defineSpec } from "./common";

export const alertSpec = defineSpec({
  name: "alert",
  parkRecipe: "alert",
  slots: ["root", "icon", "content", "title", "description"],
  variants: {},
  defaultVariants: {},
  colorPalette: null,
  states: [],
});
