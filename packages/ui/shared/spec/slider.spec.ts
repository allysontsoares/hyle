/** Slider — Park slot recipe `slider` over Ark's `Slider`. */
import { defineSpec } from "./common";

export const sliderSpec = defineSpec({
  name: "slider",
  parkRecipe: "slider",
  slots: [
    "root",
    "header",
    "label",
    "control",
    "track",
    "range",
    "thumb",
    "markerGroup",
    "marker",
    "valueText",
  ],
  variants: { size: ["sm", "md", "lg"] },
  defaultVariants: { size: "md" },
  colorPalette: "accent",
  states: [],
});
export const SLIDER_SIZES = sliderSpec.variants.size;
export type SliderSize = (typeof SLIDER_SIZES)[number];
