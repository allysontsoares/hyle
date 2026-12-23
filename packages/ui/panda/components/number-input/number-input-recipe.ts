/** Park UI's `numberInput` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. */
import { sva } from "../../styled-system/css";

import type { NumberInputSize } from "../../../shared/spec/number-input.spec";

export type { NumberInputSize };

export const numberInputRecipe = sva({
  slots: ["root", "label", "control", "input", "incrementTrigger", "decrementTrigger"],
  base: {
    root: {
      colorPalette: "accent",
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
    },
    label: { color: "fg.default", fontWeight: "medium" },
    control: {
      borderColor: "border.default",
      borderRadius: "l2",
      borderWidth: "1px",
      display: "grid",
      gridTemplateColumns: "1fr 32px",
      gridTemplateRows: "1fr 1fr",
      overflow: "hidden",
      transitionDuration: "normal",
      transitionTimingFunction: "default",
      transitionProperty: "border-color, box-shadow",
      "& > :not([hidden]) ~ :not([hidden])": {
        borderInlineStartWidth: "1px",
        borderInlineEndWidth: "0px",
      },
      "&:focus-within": {
        borderColor: "colorPalette.default",
        boxShadow: "0 0 0 1px var(--colors-color-palette-default)",
      },
      // Not in Park: disabled and invalid looks.
      _disabled: { cursor: "not-allowed", opacity: 0.4 },
      "&[data-invalid]": { colorPalette: "red", borderColor: "colorPalette.default" },
    },
    input: {
      background: "transparent",
      color: "fg.default",
      gridRow: "span 2 / span 2",
      outline: "none",
      width: "full",
      _disabled: { cursor: "not-allowed" },
    },
    incrementTrigger: {
      alignItems: "center",
      borderColor: "border.default",
      color: "fg.muted",
      cursor: "pointer",
      display: "inline-flex",
      justifyContent: "center",
      transitionDuration: "normal",
      transitionTimingFunction: "default",
      transitionProperty: "background, border-color, color, box-shadow",
      "& svg": { width: "4", height: "4" },
      _hover: { background: "gray.a2", color: "fg.default" },
      _disabled: {
        color: "fg.disabled",
        cursor: "not-allowed",
        _hover: { background: "transparent", color: "fg.disabled" },
      },
    },
    decrementTrigger: {
      alignItems: "center",
      borderColor: "border.default",
      color: "fg.muted",
      cursor: "pointer",
      display: "inline-flex",
      justifyContent: "center",
      transitionDuration: "normal",
      transitionTimingFunction: "default",
      transitionProperty: "background, border-color, color, box-shadow",
      "& svg": { width: "4", height: "4" },
      _hover: { background: "gray.a2", color: "fg.default" },
      _disabled: {
        color: "fg.disabled",
        cursor: "not-allowed",
        _hover: { background: "transparent", color: "fg.disabled" },
      },
      borderTopWidth: "1px",
    },
  },
  variants: {
    size: {
      md: {
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        control: { fontSize: "md", height: "10", minWidth: "10", paddingInlineStart: "3" },
      },
      lg: {
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        control: { fontSize: "md", height: "11", minWidth: "11", paddingInlineStart: "3.5" },
      },
      xl: {
        label: { fontSize: "md", lineHeight: "1.5rem" },
        control: { fontSize: "lg", height: "12", minWidth: "12", paddingInlineStart: "4" },
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function numberInputClasses(props: { size?: NumberInputSize | undefined } = {}) {
  return numberInputRecipe(props);
}
