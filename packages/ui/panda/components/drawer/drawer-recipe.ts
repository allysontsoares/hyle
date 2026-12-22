/**
 * Park UI's `drawer` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. As in Park's demo,
 * the close trigger is a ghost icon button in the top corner.
 */
import { css, sva } from "../../styled-system/css";

import type { DrawerVariant } from "../../../shared/spec/drawer.spec";
import { iconButtonRecipe } from "../button/button-recipe";

export type { DrawerVariant };

export const drawerRecipe = sva({
  slots: [
    "backdrop",
    "positioner",
    "content",
    "header",
    "title",
    "description",
    "body",
    "bodyContent",
    "footer",
  ],
  base: {
    backdrop: {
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
      // Not in Park: fades as the drawer is swiped away.
      "&[data-swiping]": { opacity: "calc(1 - var(--drawer-swipe-progress))" },
    },
    positioner: {
      alignItems: "center",
      display: "flex",
      height: "100dvh",
      justifyContent: "center",
      position: "fixed",
      top: "0",
      width: { base: "100vw", sm: "sm" },
      zIndex: "modal",
    },
    content: {
      background: "bg.default",
      boxShadow: "lg",
      // Not in Park, which relies on the page: in a portal, text would take the body color.
      color: "fg.default",
      display: "grid",
      gridTemplateAreas: "'header' 'body' 'footer'",
      gridTemplateColumns: "1fr",
      gridTemplateRows: "auto 1fr auto",
      height: "full",
      outline: "none",
      width: "full",
      // Not in Park, which has no swipe: back in place when let go before the threshold.
      transitionDuration: "normal",
      transitionProperty: "transform",
      transitionTimingFunction: "default",
      // The exit animation starts from the edge: keep the distance already swiped.
      _closed: { translate: "var(--drawer-translate-x, 0px)" },
      "& > :not([hidden]) ~ :not([hidden])": {
        borderTopWidth: "1px",
        // Park leaves the color to the page, which may have it as the text's.
        borderColor: "border.subtle",
        borderBottomWidth: "0px",
      },
      "&[hidden]": { display: "none" },
    },
    header: {
      display: "flex",
      flexDirection: "column",
      gap: "1",
      gridArea: "header",
      paddingBottom: "4",
      paddingInline: { base: "4", md: "6" },
      paddingTop: { base: "4", md: "6" },
    },
    title: {
      color: "fg.default",
      fontSize: "xl",
      fontWeight: "semibold",
      lineHeight: "1.875rem",
    },
    description: { color: "fg.muted", fontSize: "sm", lineHeight: "1.25rem" },
    // Park scrolls the body with the browser's bar; here a scroll area inside it does.
    body: {
      display: "flex",
      flexDirection: "column",
      gridArea: "body",
      minHeight: "0",
      overflow: "hidden",
    },
    bodyContent: {
      display: "flex",
      flexDirection: "column",
      padding: { base: "4", md: "6" },
    },
    footer: {
      display: "flex",
      gridArea: "footer",
      justifyContent: "flex-end",
      paddingBlock: "4",
      paddingInline: { base: "4", md: "6" },
    },
  },
  variants: {
    variant: {
      left: {
        positioner: { left: "0" },
        content: {
          _open: { animation: "drawer-in-left" },
          _closed: { animation: "drawer-out-left" },
        },
      },
      right: {
        positioner: { right: "0" },
        content: {
          _open: { animation: "drawer-in-right" },
          _closed: { animation: "drawer-out-right" },
        },
      },
    },
  },
  defaultVariants: { variant: "right" },
});

const closeTrigger = css(
  iconButtonRecipe.raw({ variant: "ghost" }),
  css.raw({ position: "absolute", top: "3", right: "4" }),
);

/** One class name per slot. */
export function drawerClasses(props: { variant?: DrawerVariant | undefined } = {}) {
  return { ...drawerRecipe(props), closeTrigger };
}
