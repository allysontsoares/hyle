/** Accordion — Park slot recipe `accordion` over Ark's `Accordion`. */
import { defineSpec } from "./common";

export const accordionSpec = defineSpec({
  name: "accordion",
  parkRecipe: "accordion",
  slots: ["root", "itemTrigger", "itemIndicator", "itemContent", "itemBody"],
  variants: { size: ["md"] },
  defaultVariants: { size: "md" },
  colorPalette: null,
  states: ["hidden", "disabled", "open", "closed"],
});
export const ACCORDION_SIZES = accordionSpec.variants.size;
export type AccordionSize = (typeof ACCORDION_SIZES)[number];
