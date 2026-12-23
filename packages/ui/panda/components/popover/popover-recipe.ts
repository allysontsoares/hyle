/** Park UI's `popover` slot recipe (Park UI, MIT) as Panda atomic styles. */
import { css } from "../../styled-system/css";

import { iconButtonRecipe } from "../button/button-recipe";

/** One class name per slot. */
export const popoverClasses = {
  positioner: css({ position: "relative" }),
  content: css({
    background: "bg.default",
    borderRadius: "l3",
    boxShadow: "lg",
    // Not in Park, which relies on the page: in a portal, text would take the body color.
    color: "fg.default",
    display: "flex",
    flexDirection: "column",
    maxWidth: "sm",
    outline: "none",
    padding: "4",
    // Not in Park: keeps the text off the X in the corner.
    "&:has(> [data-part=close-trigger])": { paddingInlineEnd: "12" },
    zIndex: "popover",
    _open: { animation: "fadeIn 0.25s ease-out" },
    _closed: { animation: "fadeOut 0.2s ease-out" },
    "&[hidden]": { display: "none" },
  }),
  arrow: css({
    "--arrow-size": "var(--sizes-3)",
    "--arrow-background": "var(--colors-bg-default)",
  }),
  arrowTip: css({
    borderColor: "border.subtle",
    borderLeftWidth: "1px",
    borderTopWidth: "1px",
  }),
  title: css({ fontSize: "sm", lineHeight: "1.25rem", fontWeight: "medium" }),
  description: css({ color: "fg.muted", fontSize: "sm", lineHeight: "1.25rem" }),
  closeTrigger: css(
    iconButtonRecipe.raw({ variant: "ghost", size: "sm" }),
    css.raw({ color: "fg.muted", position: "absolute", top: "1", right: "1" }),
  ),
};
