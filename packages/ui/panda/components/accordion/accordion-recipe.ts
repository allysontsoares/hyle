/** Park UI's `accordion` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. */
import { sva } from "../../styled-system/css";

import type { AccordionSize } from "../../../shared/spec/accordion.spec";

export type { AccordionSize };

export const accordionRecipe = sva({
  slots: ["root", "itemTrigger", "itemIndicator", "itemContent"],
  base: {
    root: {
      // Park leaves the color to the page, which may have it as the text's.
      borderColor: "border.subtle",
      borderBottomWidth: "1px",
      borderTopWidth: "1px",
      width: "full",
      "& > :not([hidden]) ~ :not([hidden])": {
        borderColor: "border.subtle",
        borderTopWidth: "1px",
        borderBottomWidth: "0px",
      },
    },
    itemTrigger: {
      alignItems: "center",
      color: "fg.default",
      cursor: "pointer",
      display: "flex",
      fontSize: "lg",
      fontWeight: "semibold",
      gap: "3",
      justifyContent: "space-between",
      lineHeight: "1.75rem",
      textAlign: "left",
      width: "full",
      _disabled: { color: "fg.disabled", cursor: "not-allowed" },
      // Not in Park: a focus ring.
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "border.outline",
        outlineOffset: "-2px",
      },
    },
    itemIndicator: {
      color: "fg.muted",
      flexShrink: "0",
      transformOrigin: "center",
      transitionDuration: "normal",
      transitionTimingFunction: "default",
      transitionProperty: "transform",
      _open: { transform: "rotate(-180deg)" },
      "& svg": { width: "5", height: "5" },
    },
    itemContent: {
      color: "fg.muted",
      overflow: "hidden",
      transitionDuration: "normal",
      transitionTimingFunction: "default",
      transitionProperty: "padding-bottom",
      _open: { animation: "collapse-in" },
      _closed: { animation: "collapse-out" },
    },
  },
  variants: {
    size: {
      md: {
        itemTrigger: { paddingBlock: "4" },
        itemContent: { paddingBottom: "6", paddingRight: "8", _closed: { paddingBottom: "0" } },
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function accordionClasses(props: { size?: AccordionSize | undefined } = {}) {
  return accordionRecipe(props);
}
