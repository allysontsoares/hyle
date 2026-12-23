/** Progress — Park slot recipe `progress` over Ark's `Progress`. */
import { defineSpec } from "./common";

export const progressSpec = defineSpec({
  name: "progress",
  parkRecipe: "progress",
  slots: ["root", "label", "track", "range", "circle", "circleTrack", "circleRange", "valueText"],
  variants: { size: ["sm", "md", "lg"] },
  defaultVariants: { size: "md" },
  colorPalette: "accent",
  states: [],
});
export const PROGRESS_SIZES = progressSpec.variants.size;
export type ProgressSize = (typeof PROGRESS_SIZES)[number];
