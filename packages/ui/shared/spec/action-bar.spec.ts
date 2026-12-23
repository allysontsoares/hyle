/** Action bar — over Ark's `Popover`. Park 0.20 has no recipe: derived from the tokens. */
import { defineSpec } from "./common";

export const actionBarSpec = defineSpec({
  name: "action-bar",
  parkRecipe: null,
  slots: ["positioner", "content", "selection", "separator", "closeTrigger"],
  variants: { placement: ["bottom", "bottom-start", "bottom-end"] },
  defaultVariants: { placement: "bottom" },
  colorPalette: null,
  states: ["open", "closed", "hidden"],
  composes: {
    closeTrigger: { component: "icon-button", variants: { variant: "ghost", size: "sm" } },
  },
});

export const ACTION_BAR_PLACEMENTS = actionBarSpec.variants.placement;
export type ActionBarPlacement = (typeof ACTION_BAR_PLACEMENTS)[number];
