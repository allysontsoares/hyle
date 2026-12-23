/**
 * Park UI's `toast` slot recipe (Park UI, MIT) as Panda atomic styles. Ark places the toasts and
 * stacks them.
 */
import { css } from "../../styled-system/css";

import { buttonRecipe, iconButtonRecipe } from "../button/button-recipe";

/** One class name per slot. */
export const toastClasses = {
  root: css({
    background: "bg.default",
    borderRadius: "l3",
    boxShadow: "lg",
    // Not in Park, which relies on the page: in a portal, text would take the body color.
    color: "fg.default",
    minWidth: "xs",
    padding: "4",
    position: "relative",
    overflowWrap: "anywhere",
    // Park's keyframes are not in its CSS: the toast slides with the position Ark computes.
    height: "var(--height)",
    opacity: "var(--opacity)",
    scale: "var(--scale)",
    translate: "var(--x) var(--y) 0",
    transitionDuration: "slow",
    transitionProperty: "translate, scale, opacity, height",
    transitionTimingFunction: "cubic-bezier(0.21, 1.02, 0.73, 1)",
    willChange: "translate, opacity, scale",
    zIndex: "var(--z-index)",
    _closed: { transitionDuration: "fast" },
  }),
  title: css({
    color: "fg.default",
    fontSize: "sm",
    lineHeight: "1.25rem",
    fontWeight: "semibold",
    paddingRight: "8",
  }),
  description: css({
    color: "fg.muted",
    fontSize: "sm",
    lineHeight: "1.25rem",
    paddingRight: "8",
  }),
  actionTrigger: css(
    buttonRecipe.raw({ variant: "link", size: "sm" }),
    css.raw({ marginTop: "2" }),
  ),
  closeTrigger: css(
    iconButtonRecipe.raw({ variant: "ghost", size: "sm" }),
    css.raw({ position: "absolute", top: "3", right: "3" }),
  ),
};
