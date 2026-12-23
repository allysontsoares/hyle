/** Action bar styles for Panda. Park UI has no recipe for it: the look comes from the tokens. */
import { css, sva } from "../../styled-system/css";

import type { ActionBarPlacement } from "../../../shared/spec/action-bar.spec";
import { iconButtonRecipe } from "../button/button-recipe";

export type { ActionBarPlacement };

export const actionBarRecipe = sva({
  slots: ["positioner", "content", "selection", "separator"],
  base: {
    positioner: {
      bottom: "calc(env(safe-area-inset-bottom) + 1rem)",
      display: "flex",
      left: "0",
      paddingInline: "4",
      pointerEvents: "none",
      position: "fixed",
      // Stays in place when a dialog locks the scroll and the page's scrollbar goes away.
      right: "var(--scrollbar-width, 0px)",
      // Over the page, under a dialog that one of its actions opens.
      zIndex: "banner",
    },
    content: {
      alignItems: "center",
      background: "bg.default",
      borderColor: "border.subtle",
      borderRadius: "l3",
      borderWidth: "1px",
      boxShadow: "lg",
      color: "fg.default",
      display: "flex",
      flexWrap: "wrap",
      fontSize: "sm",
      gap: "2",
      lineHeight: "1.25rem",
      outline: "none",
      padding: "2",
      pointerEvents: "auto",
      _open: {
        animation: "slide-in 0.25s var(--easings-emphasized-in)",
        _motionReduce: { animation: "fade-in 0.15s" },
      },
      _closed: {
        animation: "slide-out 0.15s var(--easings-emphasized-out)",
        _motionReduce: { animation: "fade-out 0.15s" },
      },
      "&[hidden]": { display: "none" },
    },
    selection: {
      fontVariantNumeric: "tabular-nums",
      fontWeight: "medium",
      paddingInline: "2",
      whiteSpace: "nowrap",
    },
    separator: { background: "border.subtle", height: "5", width: "1px" },
  },
  variants: {
    placement: {
      bottom: { positioner: { justifyContent: "center" } },
      "bottom-start": { positioner: { justifyContent: "flex-start" } },
      "bottom-end": { positioner: { justifyContent: "flex-end" } },
    },
  },
  defaultVariants: { placement: "bottom" },
});

const closeTrigger = css(
  iconButtonRecipe.raw({ variant: "ghost", size: "sm" }),
  css.raw({ color: "fg.muted" }),
);

/** One class name per slot. */
export function actionBarClasses(props: { placement?: ActionBarPlacement | undefined } = {}) {
  return { ...actionBarRecipe(props), closeTrigger };
}
