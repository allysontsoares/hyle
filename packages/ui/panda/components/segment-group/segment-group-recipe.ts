/** Park UI's `segmentGroup` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. */
import { sva } from "../../styled-system/css";

import type { SegmentGroupSize } from "../../../shared/spec/segment-group.spec";

export type { SegmentGroupSize };

export const segmentGroupRecipe = sva({
  slots: ["root", "item", "indicator"],
  base: {
    root: {
      colorPalette: "accent",
      alignItems: "flex-start",
      // Park leaves the color to the page, which may have it as the text's.
      borderColor: "border.subtle",
      display: "flex",
      "&[data-orientation=horizontal]": {
        borderBottomWidth: "1px",
        flexDirection: "row",
        gap: "4",
      },
      "&[data-orientation=vertical]": { borderLeftWidth: "1px", flexDirection: "column", gap: "1" },
    },
    item: {
      color: "fg.muted",
      cursor: "pointer",
      fontWeight: "medium",
      transitionDuration: "normal",
      transitionTimingFunction: "default",
      transitionProperty: "color",
      "&[data-orientation=horizontal]": { paddingBottom: "3", paddingInline: "1" },
      "&[data-orientation=vertical]": { paddingBlock: "1.5", paddingInline: "3" },
      _hover: { color: "fg.default" },
      _checked: {
        color: "fg.default",
        fontWeight: "semibold",
        _hover: { color: "fg.default" },
        // Panda sorts checked after disabled.
        _disabled: { color: "fg.disabled" },
      },
      _disabled: {
        color: "fg.disabled",
        cursor: "not-allowed",
        _hover: { color: "fg.disabled" },
      },
      // Not in Park: a focus ring.
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "border.outline",
        outlineOffset: "2px",
        borderRadius: "l1",
      },
    },
    indicator: {
      borderColor: "colorPalette.default",
      "&[data-orientation=horizontal]": {
        borderBottomWidth: "2px",
        bottom: "0",
        transform: "translateY(1px)",
        width: "var(--width)",
      },
      "&[data-orientation=vertical]": {
        borderLeftWidth: "2px",
        height: "var(--height)",
        transform: "translateX(-1px)",
      },
    },
  },
  variants: {
    size: {
      sm: { item: { fontSize: "sm", lineHeight: "1.25rem" } },
      md: { item: { fontSize: "md", lineHeight: "1.5rem" } },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function segmentGroupClasses(props: { size?: SegmentGroupSize | undefined } = {}) {
  return segmentGroupRecipe(props);
}
