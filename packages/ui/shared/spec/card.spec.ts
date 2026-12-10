/** Card — Park slot recipe `card` (explicit slots, no variants). */
import { defineSpec } from "./common";

export const cardSpec = defineSpec({
  name: "card",
  parkRecipe: "card",
  slots: ["root", "header", "body", "footer", "title", "description"],
  variants: {},
  defaultVariants: {},
  colorPalette: "accent",
  states: [],
});

export const CARD_SLOTS = cardSpec.slots;
export type CardSlot = (typeof CARD_SLOTS)[number];
