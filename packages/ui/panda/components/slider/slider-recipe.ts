/** Park UI's `slider` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. */
import { sva } from "../../styled-system/css";

import type { SliderSize } from "../../../shared/spec/slider.spec";

export type { SliderSize };

export const sliderRecipe = sva({
  slots: ["root", "header", "label", "control", "track", "range", "thumb", "markerGroup", "marker"],
  base: {
    root: {
      colorPalette: "accent",
      display: "flex",
      flexDirection: "column",
      gap: "1",
      width: "full",
    },
    header: {
      // Not in Park: the label and the value, side by side.
      color: "fg.default",
      display: "flex",
      justifyContent: "space-between",
    },
    label: { color: "fg.default", fontWeight: "medium" },
    control: {
      alignItems: "center",
      cursor: "pointer",
      display: "flex",
      position: "relative",
      // Not in Park: disabled look.
      _disabled: { cursor: "not-allowed", opacity: 0.4 },
    },
    track: {
      background: "bg.emphasized",
      borderRadius: "full",
      flex: "1",
      overflow: "hidden",
    },
    range: { background: "colorPalette.default" },
    thumb: {
      background: "bg.default",
      borderColor: "colorPalette.default",
      borderRadius: "full",
      borderWidth: "2px",
      boxShadow: "sm",
      outline: "none",
      zIndex: "1",
      // Not in Park: a focus ring.
      _focusVisible: { outline: "2px solid", outlineColor: "border.outline", outlineOffset: "2px" },
    },
    markerGroup: { marginTop: "-1" },
    marker: {
      "--before-background": "white",
      color: "fg.muted",
      _dark: { "--before-background": "var(--colors-color-palette-fg)" },
      _before: {
        background: "white",
        borderRadius: "full",
        content: '""',
        display: "block",
        left: "50%",
        position: "relative",
        transform: "translateX(-50%)",
      },
      "&[data-state=under-value]::before": { background: "var(--before-background)" },
    },
  },
  variants: {
    size: {
      sm: {
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        control: { height: "4" },
        track: { height: "1.5" },
        range: { height: "1.5" },
        thumb: { width: "4", height: "4" },
        marker: {
          fontSize: "sm",
          lineHeight: "1.25rem",
          _before: { width: "1", height: "1", top: "-2.5" },
        },
      },
      md: {
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        control: { height: "5" },
        track: { height: "2" },
        range: { height: "2" },
        thumb: { width: "5", height: "5" },
        marker: {
          fontSize: "sm",
          lineHeight: "1.25rem",
          _before: { width: "1", height: "1", top: "-3" },
        },
      },
      lg: {
        label: { fontSize: "md", lineHeight: "1.5rem" },
        control: { height: "6" },
        track: { height: "2.5" },
        range: { height: "2.5" },
        thumb: { width: "6", height: "6" },
        marker: {
          fontSize: "md",
          lineHeight: "1.5rem",
          _before: { width: "1.5", height: "1.5", top: "-15px" },
        },
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function sliderClasses(props: { size?: SliderSize | undefined } = {}) {
  return sliderRecipe(props);
}
