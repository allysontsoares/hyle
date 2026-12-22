/**
 * Park UI's `dialog` slot recipe (Park UI, MIT) as Panda atomic styles. As in Park's demo, the
 * close trigger is a ghost `sm` icon button in the top corner. The content has no padding.
 */
import { css } from "../../styled-system/css";

import { iconButtonRecipe } from "../button/button-recipe";

export const dialogClasses = {
  backdrop: css({
    backdropFilter: "blur(4px)",
    background: "white.a10",
    height: "100vh",
    left: "0",
    position: "fixed",
    top: "0",
    width: "100vw",
    zIndex: "overlay",
    _dark: { background: "black.a10" },
    _open: { animation: "backdrop-in" },
    _closed: { animation: "backdrop-out" },
  }),
  positioner: css({
    alignItems: "center",
    display: "flex",
    height: "100dvh",
    justifyContent: "center",
    left: "0",
    overflow: "auto",
    position: "fixed",
    top: "0",
    width: "100vw",
    zIndex: "modal",
  }),
  content: css({
    background: "bg.default",
    borderRadius: "l3",
    boxShadow: "lg",
    // Not in Park, which relies on the page: in a portal, text would take the body color.
    color: "fg.default",
    minWidth: "sm",
    position: "relative",
    _open: { animation: "dialog-in" },
    _closed: { animation: "dialog-out" },
  }),
  title: css({ fontSize: "lg", lineHeight: "1.75rem", fontWeight: "semibold" }),
  description: css({ color: "fg.muted", fontSize: "sm", lineHeight: "1.25rem" }),
  closeTrigger: css(
    iconButtonRecipe.raw({ variant: "ghost", size: "sm" }),
    css.raw({ position: "absolute", top: "2", right: "2" }),
  ),
};
