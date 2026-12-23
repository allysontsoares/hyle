/** Park UI's `progress` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. */
import { sva } from "../../styled-system/css";

import type { ProgressSize } from "../../../shared/spec/progress.spec";

export type { ProgressSize };

export const progressRecipe = sva({
  slots: ["root", "label", "track", "range", "circle", "circleTrack", "circleRange", "valueText"],
  base: {
    root: {
      colorPalette: "accent",
      alignItems: "center",
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
      width: "full",
    },
    label: {
      color: "fg.default",
      fontSize: "sm",
      lineHeight: "1.25rem",
      fontWeight: "medium",
    },
    track: {
      background: "bg.emphasized",
      borderRadius: "l2",
      overflow: "hidden",
      width: "100%",
    },
    range: {
      background: "colorPalette.default",
      height: "100%",
      transitionDuration: "0.2s",
      transitionProperty: "width",
      transitionTimingFunction: "ease-in-out",
      // Not in Park: no value yet.
      "&[data-state=indeterminate]": { animation: "skeleton-pulse", width: "100%" },
    },
    circle: {},
    circleTrack: { stroke: "bg.emphasized" },
    circleRange: {
      stroke: "colorPalette.default",
      transitionDuration: "0.6s",
      transitionProperty: "stroke-dasharray, stroke",
      "&[data-state=indeterminate]": { animation: "skeleton-pulse" },
    },
    valueText: { fontSize: "sm", lineHeight: "1.25rem" },
  },
  variants: {
    size: {
      sm: {
        track: { height: "1.5" },
        circle: { "--size": "36px", "--thickness": "4px" },
      },
      md: { track: { height: "2" }, circle: { "--size": "40px", "--thickness": "4px" } },
      lg: {
        track: { height: "2.5" },
        circle: { "--size": "44px", "--thickness": "4px" },
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function progressClasses(props: { size?: ProgressSize | undefined } = {}) {
  return progressRecipe(props);
}
