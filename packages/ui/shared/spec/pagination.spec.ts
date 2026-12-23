/** Pagination — Park slot recipe `pagination` over Ark's `Pagination`. */
import { defineSpec } from "./common";

export const paginationSpec = defineSpec({
  name: "pagination",
  parkRecipe: "pagination",
  slots: ["root", "ellipsis", "item", "prevTrigger", "nextTrigger"],
  variants: {},
  defaultVariants: {},
  colorPalette: null,
  states: [],
});
