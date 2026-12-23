/** Park UI's `checkbox` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. */
import { sva } from "../../styled-system/css";

import type { CheckboxSize } from "../../../shared/spec/checkbox.spec";

export type { CheckboxSize };

export const checkboxRecipe = sva({
  slots: ["root", "control", "label"],
  base: {
    root: { colorPalette: "accent", display: "flex", alignItems: "center" },
    control: {
      color: "colorPalette.fg",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: "0",
      borderColor: "border.default",
      borderWidth: "1px",
      transitionDuration: "normal",
      transitionTimingFunction: "default",
      transitionProperty: "border-color, background",
      _hover: { background: "bg.subtle" },
      _checked: {
        background: "colorPalette.default",
        borderColor: "colorPalette.default",
        _hover: { background: "colorPalette.default" },
      },
      _indeterminate: {
        background: "colorPalette.default",
        borderColor: "colorPalette.default",
        _hover: { background: "colorPalette.default" },
      },
      // The hidden input, right after the control, takes the focus.
      "&:has(+ :focus-visible)": {
        outline: "2px solid",
        outlineColor: "border.outline",
        outlineOffset: "2px",
        _checked: { outlineColor: "colorPalette.default" },
      },
      // Not in Park: disabled and invalid looks.
      _disabled: { cursor: "not-allowed", opacity: 0.4 },
      "&[data-invalid]": { borderColor: "red.default" },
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
        control: {
          width: "4",
          height: "4",
          borderRadius: "l1",
          "& svg": { width: "3", height: "3" },
        },
      },
      md: {
        root: { gap: "3" },
        label: { fontSize: "md", lineHeight: "1.5rem" },
        control: {
          width: "5",
          height: "5",
          borderRadius: "l1",
          "& svg": { width: "3.5", height: "3.5" },
        },
      },
      lg: {
        root: { gap: "4" },
        label: { fontSize: "lg", lineHeight: "1.75rem" },
        control: {
          width: "6",
          height: "6",
          borderRadius: "l1",
          "& svg": { width: "4", height: "4" },
        },
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function checkboxClasses(props: { size?: CheckboxSize | undefined } = {}) {
  return checkboxRecipe(props);
}
