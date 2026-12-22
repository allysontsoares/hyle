/** Fieldset — Ark `Fieldset` anatomy. Park 0.20 has no recipe: derived from the tokens, like Field. */
import { defineSpec } from "./common";

export const fieldsetSpec = defineSpec({
  name: "fieldset",
  parkRecipe: null,
  slots: ["root", "legend", "helperText", "errorText"],
  variants: {},
  defaultVariants: {},
  colorPalette: null,
  states: ["disabled"],
});

export const FIELDSET_SLOTS = fieldsetSpec.slots;
export type FieldsetSlot = (typeof FIELDSET_SLOTS)[number];
