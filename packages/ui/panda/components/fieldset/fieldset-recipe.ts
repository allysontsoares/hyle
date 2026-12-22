/** Fieldset styles for Panda. Park UI has no recipe for it: the look comes from the tokens. */
import { css } from "../../styled-system/css";

/** One class name per slot. */
export const fieldsetClasses = {
  root: css({ display: "flex", flexDirection: "column", gap: "4", minWidth: "0", width: "full" }),
  // Browsers lay a legend out apart, outside the gap: the margin stands in for it.
  legend: css({
    color: "fg.default",
    fontSize: "lg",
    fontWeight: "semibold",
    lineHeight: "1.75rem",
    marginBottom: "4",
    "&:has(+ [data-part=helper-text])": { marginBottom: "0" },
    _disabled: { color: "fg.disabled" },
  }),
  helperText: css({ color: "fg.muted", fontSize: "sm", lineHeight: "1.25rem" }),
  errorText: css({ color: "red.text", fontSize: "sm", lineHeight: "1.25rem" }),
};
