/** Park UI's `tooltip` slot recipe (Park UI, MIT) as Panda atomic styles. */
import { css } from "../../styled-system/css";

/** One class name per slot. */
export const tooltipClasses = {
  content: css({
    background: "gray.a12",
    borderRadius: "l2",
    boxShadow: "sm",
    color: "bg.default",
    fontSize: "xs",
    fontWeight: "semibold",
    lineHeight: "1.125rem",
    maxWidth: "2xs",
    paddingBlock: "2",
    paddingInline: "3",
    // Not in Park: above dialogs and popovers.
    zIndex: "tooltip",
    _open: { animation: "fadeIn 0.25s ease-out" },
    _closed: { animation: "fadeOut 0.2s ease-out" },
  }),
};
