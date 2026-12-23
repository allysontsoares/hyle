/** Park UI's `radioGroup` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. */
import { sva } from "../../styled-system/css";

import type { RadioGroupSize } from "../../../shared/spec/radio-group.spec";

export type { RadioGroupSize };

export const radioGroupRecipe = sva({
  slots: ["root", "label", "item", "itemControl", "itemText"],
  base: {
    root: {
      colorPalette: "accent",
      display: "flex",
      "&[data-orientation=vertical]": { flexDirection: "column" },
      "&[data-orientation=horizontal]": { flexDirection: "row" },
    },
    label: {
      // Not in Park: the form label's look.
      color: "fg.default",
      fontSize: "sm",
      lineHeight: "1.25rem",
      fontWeight: "medium",
    },
    item: {
      alignItems: "center",
      cursor: "pointer",
      display: "flex",
      _disabled: { cursor: "not-allowed" },
    },
    itemControl: {
      background: "transparent",
      borderColor: "border.default",
      borderRadius: "full",
      borderWidth: "1px",
      flexShrink: "0",
      transitionDuration: "normal",
      transitionTimingFunction: "default",
      transitionProperty: "background",
      _hover: { background: "bg.subtle" },
      _checked: {
        background: "colorPalette.default",
        borderColor: "colorPalette.default",
        outlineColor: "bg.default",
        outlineStyle: "solid",
        _hover: { background: "colorPalette.default" },
        // Panda sorts checked after disabled.
        _disabled: { borderColor: "border.disabled" },
      },
      _disabled: {
        borderColor: "border.disabled",
        color: "fg.disabled",
        _hover: { background: "transparent" },
      },
      // Not in Park: a focus ring (the outline is the dot's), and disabled and invalid looks.
      _focusVisible: {
        boxShadow: "0 0 0 2px var(--colors-bg-default), 0 0 0 4px var(--colors-border-outline)",
      },
      "&[data-disabled][data-state=checked]": { background: "colorPalette.default", opacity: 0.4 },
      "&[data-invalid]": { borderColor: "red.default" },
    },
    itemText: {
      color: "fg.default",
      fontWeight: "medium",
      _disabled: { color: "fg.disabled" },
    },
  },
  variants: {
    size: {
      sm: {
        root: {
          "&[data-orientation=vertical]": { gap: "3" },
          "&[data-orientation=horizontal]": { gap: "4" },
        },
        item: { gap: "2" },
        itemText: { fontSize: "sm", lineHeight: "1.25rem" },
        itemControl: {
          width: "4",
          height: "4",
          _checked: { outlineOffset: "-4px", outlineWidth: "3px" },
        },
      },
      md: {
        root: {
          "&[data-orientation=vertical]": { gap: "4" },
          "&[data-orientation=horizontal]": { gap: "6" },
        },
        item: { gap: "3" },
        itemText: { fontSize: "md", lineHeight: "1.5rem" },
        itemControl: {
          width: "5",
          height: "5",
          _checked: { outlineOffset: "-5px", outlineWidth: "4px" },
        },
      },
      lg: {
        root: {
          "&[data-orientation=vertical]": { gap: "5" },
          "&[data-orientation=horizontal]": { gap: "8" },
        },
        item: { gap: "4" },
        itemText: { fontSize: "lg", lineHeight: "1.75rem" },
        itemControl: {
          width: "6",
          height: "6",
          _checked: { outlineOffset: "-6px", outlineWidth: "5px" },
        },
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function radioGroupClasses(props: { size?: RadioGroupSize | undefined } = {}) {
  return radioGroupRecipe(props);
}
