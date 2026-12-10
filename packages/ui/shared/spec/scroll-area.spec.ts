/** Scroll area — Ark `ScrollArea` anatomy. Park 0.20 has no recipe: the look is derived from the tokens. */
import { defineSpec } from "./common";

export const scrollAreaSpec = defineSpec({
  name: "scroll-area",
  parkRecipe: null,
  slots: ["root", "viewport", "content", "scrollbar", "thumb", "corner"],
  variants: {},
  defaultVariants: {},
  colorPalette: null,
  states: ["hover"],
});

export const SCROLL_AREA_SLOTS = scrollAreaSpec.slots;
export type ScrollAreaSlot = (typeof SCROLL_AREA_SLOTS)[number];
