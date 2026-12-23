/** Tabs — Park slot recipe `tabs` over Ark's `Tabs`. */
import { defineSpec } from "./common";

export const tabsSpec = defineSpec({
  name: "tabs",
  parkRecipe: "tabs",
  slots: ["root", "list", "trigger", "content", "indicator"],
  variants: { variant: ["enclosed", "line", "outline"], size: ["sm", "md", "lg"] },
  defaultVariants: { variant: "line", size: "md" },
  colorPalette: "accent",
  states: ["disabled", "hover", "selected"],
});
export const TABS_VARIANTS = tabsSpec.variants.variant;
export type TabsVariant = (typeof TABS_VARIANTS)[number];
export const TABS_SIZES = tabsSpec.variants.size;
export type TabsSize = (typeof TABS_SIZES)[number];
