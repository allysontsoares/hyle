/** Angle slider — Ark `AngleSlider` anatomy. Park 0.20 has no recipe: derived from the tokens. */
import { defineSpec } from "./common";

export const angleSliderSpec = defineSpec({
  name: "angle-slider",
  parkRecipe: null,
  slots: ["root", "label", "control", "thumb", "markerGroup", "marker", "valueText"],
  variants: {},
  defaultVariants: {},
  colorPalette: "accent",
  states: ["disabled", "focusVisible"],
});

export const ANGLE_SLIDER_SLOTS = angleSliderSpec.slots;
export type AngleSliderSlot = (typeof ANGLE_SLIDER_SLOTS)[number];
