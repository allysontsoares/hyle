/** Dialog — Park slot recipe `dialog` over Ark's dialog anatomy. Compositions from Park's demo. */
import { defineSpec } from "./common";

export const dialogSpec = defineSpec({
  name: "dialog",
  parkRecipe: "dialog",
  slots: ["trigger", "backdrop", "positioner", "content", "title", "description", "closeTrigger"],
  variants: {},
  defaultVariants: {},
  colorPalette: null,
  states: ["open", "closed"],
  composes: {
    trigger: { component: "button", variants: {} },
    closeTrigger: { component: "icon-button", variants: { variant: "ghost", size: "sm" } },
  },
});

export const DIALOG_SLOTS = dialogSpec.slots;
export type DialogSlot = (typeof DIALOG_SLOTS)[number];
