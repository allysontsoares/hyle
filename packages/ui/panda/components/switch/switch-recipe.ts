/** Park UI's `switchRecipe` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. */
import { sva } from "../../styled-system/css";

import type { SwitchSize } from "../../../shared/spec/switch.spec";

export type { SwitchSize };

export const switchRecipe = sva({
  slots: ["root", "control", "thumb", "label"],
  base: {
    root: {
      colorPalette: "accent",
      alignItems: "center",
      display: "flex",
      position: "relative",
    },
    control: {
      alignItems: "center",
      background: "bg.emphasized",
      borderRadius: "full",
      cursor: "pointer",
      display: "inline-flex",
      flexShrink: "0",
      transitionDuration: "normal",
      transitionTimingFunction: "default",
      transitionProperty: "background",
      _checked: { background: "colorPalette.default" },
      // Not in Park: focus, disabled and invalid looks.
      _focusVisible: { outline: "2px solid", outlineColor: "border.outline", outlineOffset: "2px" },
      _disabled: { cursor: "not-allowed", opacity: 0.4 },
      "&[data-invalid]": {
        outline: "2px solid",
        outlineColor: "red.default",
        outlineOffset: "2px",
      },
    },
    thumb: {
      background: "bg.default",
      borderRadius: "full",
      boxShadow: "xs",
      transitionDuration: "normal",
      transitionTimingFunction: "default",
      transitionProperty: "transform, background",
      _checked: { transform: "translateX(100%)", _dark: { background: "colorPalette.fg" } },
    },
    label: {
      color: "fg.default",
      fontWeight: "medium",
      _disabled: { color: "fg.disabled" },
    },
  },
  variants: {
    size: {
      sm: {
        root: { gap: "2" },
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        control: { padding: "0.5", width: "7" },
        thumb: { width: "3", height: "3" },
      },
      md: {
        root: { gap: "3" },
        label: { fontSize: "md", lineHeight: "1.5rem" },
        control: { padding: "0.5", width: "9" },
        thumb: { width: "4", height: "4" },
      },
      lg: {
        root: { gap: "4" },
        label: { fontSize: "lg", lineHeight: "1.75rem" },
        control: { padding: "0.5", width: "11" },
        thumb: { width: "5", height: "5" },
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function switchClasses(props: { size?: SwitchSize | undefined } = {}) {
  return switchRecipe(props);
}
