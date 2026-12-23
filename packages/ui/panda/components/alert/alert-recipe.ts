/** Park UI's `alert` slot recipe (Park UI, MIT) as Panda atomic styles. */
import { css } from "../../styled-system/css";

/** One class name per slot. */
export const alertClasses = {
  root: css({
    background: "bg.default",
    // Park leaves the color to the page, which may have it as the text's.
    borderColor: "border.default",
    borderRadius: "l3",
    borderWidth: "1px",
    display: "flex",
    gap: "3",
    padding: "4",
    width: "full",
  }),
  icon: css({ color: "fg.default", flexShrink: "0", width: "5", height: "5" }),
  content: css({ display: "flex", flexDirection: "column", gap: "1" }),
  title: css({
    color: "fg.default",
    fontSize: "sm",
    lineHeight: "1.25rem",
    fontWeight: "semibold",
  }),
  description: css({ color: "fg.muted", fontSize: "sm", lineHeight: "1.25rem" }),
};
