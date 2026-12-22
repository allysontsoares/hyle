/** Scroll area styles for Panda. Park UI has no recipe for it: the look comes from the tokens. */
import { css } from "../../styled-system/css";

/** One class name per slot. */
export const scrollAreaClasses = {
  // A column, so the viewport follows the root's `height` or `max-height`.
  root: css({ display: "flex", flexDirection: "column", overflow: "hidden", width: "full" }),
  viewport: css({
    borderRadius: "inherit",
    flex: "1",
    minHeight: "0",
    outline: "none",
    scrollbarWidth: "none",
    "&::-webkit-scrollbar": { display: "none" },
    // Inside the box: the root clips what is outside.
    _focusVisible: {
      outline: "2px solid",
      outlineColor: "border.outline",
      outlineOffset: "-2px",
    },
  }),
  scrollbar: css({
    display: "flex",
    opacity: 0,
    padding: "0.5",
    transitionDuration: "normal",
    transitionProperty: "opacity",
    transitionTimingFunction: "default",
    "&[data-orientation=vertical]": { width: "2.5" },
    "&[data-orientation=horizontal]": { flexDirection: "column", height: "2.5" },
    "&:is([data-hover], [data-scrolling], [data-dragging])": { opacity: 1 },
    // Not `display: none`: Ark measures the scrollbar to size the thumb.
    "&[data-orientation=vertical]:not([data-overflow-y])": { visibility: "hidden" },
    "&[data-orientation=horizontal]:not([data-overflow-x])": { visibility: "hidden" },
  }),
  thumb: css({
    background: "gray.a7",
    borderRadius: "full",
    flex: "1",
    transitionDuration: "normal",
    transitionProperty: "background-color",
    transitionTimingFunction: "default",
    // Not `_hover`: Ark sets `data-hover` here while the pointer is anywhere in the area.
    "&:is(:hover, [data-dragging])": { background: "gray.a9" },
  }),
};
