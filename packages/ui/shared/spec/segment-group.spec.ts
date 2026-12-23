/** Segment group — Park slot recipe `segmentGroup` over Ark's `SegmentGroup`. */
import { defineSpec } from "./common";

export const segmentGroupSpec = defineSpec({
  name: "segment-group",
  parkRecipe: "segmentGroup",
  slots: ["root", "item", "indicator"],
  variants: { size: ["sm", "md"] },
  defaultVariants: { size: "md" },
  colorPalette: "accent",
  states: ["checked", "hover", "disabled"],
});
export const SEGMENT_GROUP_SIZES = segmentGroupSpec.variants.size;
export type SegmentGroupSize = (typeof SEGMENT_GROUP_SIZES)[number];
