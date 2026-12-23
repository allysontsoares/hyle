/** Table — Park slot recipe `table` on native elements. */
import { defineSpec } from "./common";

export const tableSpec = defineSpec({
  name: "table",
  parkRecipe: "table",
  slots: ["root", "head", "body", "footer", "row", "header", "cell", "caption"],
  variants: { variant: ["plain", "outline"], size: ["sm", "md"] },
  defaultVariants: { variant: "plain", size: "md" },
  colorPalette: null,
  states: ["selected", "hover"],
});
export const TABLE_VARIANTS = tableSpec.variants.variant;
export type TableVariant = (typeof TABLE_VARIANTS)[number];
export const TABLE_SIZES = tableSpec.variants.size;
export type TableSize = (typeof TABLE_SIZES)[number];
