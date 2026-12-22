/** Angle slider styles for Panda. Park UI has no recipe for it: the look comes from the tokens. */
import { css } from "../../styled-system/css";

/** One class name per slot. */
export const angleSliderClasses = {
  root: css({
    colorPalette: "accent",
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    gap: "1.5",
    width: "fit-content",
  }),
  label: css({
    color: "fg.default",
    fontSize: "sm",
    fontWeight: "medium",
    lineHeight: "1.25rem",
  }),
  control: css({
    borderColor: "border.default",
    borderRadius: "full",
    borderWidth: "1px",
    cursor: "pointer",
    height: "24",
    position: "relative",
    width: "24",
    "&[data-invalid]": { borderColor: "red.default" },
    "&[data-readonly]": { cursor: "default" },
    _disabled: { cursor: "not-allowed", opacity: 0.4 },
  }),
  /** A radius that Ark rotates; only the dot at its tip shows. The control takes the pointer. */
  thumb: css({
    height: "full",
    left: "calc(50% - 6px)",
    outline: "none",
    pointerEvents: "none",
    position: "absolute",
    top: "0",
    width: "3",
    _before: {
      background: "colorPalette.default",
      borderRadius: "full",
      content: '""',
      height: "3",
      left: "0",
      position: "absolute",
      top: "3",
      width: "3",
    },
    _focusVisible: {
      _before: {
        outline: "2px solid",
        outlineColor: "border.outline",
        outlineOffset: "2px",
      },
    },
  }),
  markerGroup: css({ inset: "0", pointerEvents: "none", position: "absolute" }),
  marker: css({
    height: "full",
    left: "calc(50% - 0.5px)",
    position: "absolute",
    top: "0",
    width: "1px",
    _before: {
      background: "border.default",
      content: '""',
      height: "1",
      left: "0",
      position: "absolute",
      top: "1",
      width: "1px",
    },
  }),
  valueText: css({
    alignItems: "center",
    color: "fg.default",
    display: "flex",
    fontSize: "sm",
    fontVariantNumeric: "tabular-nums",
    fontWeight: "medium",
    inset: "0",
    justifyContent: "center",
    lineHeight: "1.25rem",
    pointerEvents: "none",
    position: "absolute",
  }),
};
