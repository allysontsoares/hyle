/** Drawer — Park slot recipe `drawer` over Ark's `Drawer`, which adds swipe to close. */
import { defineSpec } from "./common";

export const drawerSpec = defineSpec({
  name: "drawer",
  parkRecipe: "drawer",
  slots: [
    "trigger",
    "backdrop",
    "positioner",
    "content",
    "header",
    "title",
    "description",
    "body",
    "footer",
    "closeTrigger",
  ],
  variants: { variant: ["left", "right"] },
  defaultVariants: { variant: "right" },
  colorPalette: null,
  states: ["open", "closed", "hidden"],
  composes: {
    trigger: { component: "button", variants: {} },
    closeTrigger: { component: "icon-button", variants: { variant: "ghost" } },
  },
});

export const DRAWER_VARIANTS = drawerSpec.variants.variant;
export type DrawerVariant = (typeof DRAWER_VARIANTS)[number];
