/** Angle slider styles for Panda. Park UI has no recipe for it: the look comes from the tokens. */
import { css } from "../../styled-system/css";

/** One class name per slot. */
export const angleSliderClasses = {
  root: css({
    colorPalette: "accent",
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    gap: "3",
    width: "fit-content",
    "&[data-invalid]": { colorPalette: "red" },
  }),
  label: css({
    color: "fg.default",
    fontSize: "sm",
    fontWeight: "medium",
    lineHeight: "1.25rem",
  }),
  /** The ring: filled from the top to the angle, with a round start. The thumb covers the end. */
  control: css({
    "--fill": "var(--colors-color-palette-default)",
    "--track": "var(--colors-bg-emphasized)",
    "--arc": "var(--fill) var(--angle), var(--track) 0",
    borderRadius: "full",
    cursor: "pointer",
    height: "32",
    position: "relative",
    width: "32",
    "&[data-readonly]": { cursor: "default" },
    _disabled: { cursor: "not-allowed", opacity: 0.4 },
    _rtl: { "--arc": "var(--track) var(--angle), var(--fill) 0" },
    _before: {
      background:
        "radial-gradient(circle at 50% 6px, var(--fill) 5.5px, transparent 6px), conic-gradient(var(--arc))",
      borderRadius: "full",
      content: '""',
      inset: "0",
      mask: "radial-gradient(farthest-side, transparent calc(100% - 12.5px), black calc(100% - 12px))",
      position: "absolute",
    },
  }),
  /** A radius that Ark rotates; only the dot at its tip shows. The control takes the pointer. */
  thumb: css({
    height: "full",
    left: "calc(50% - 10px)",
    outline: "none",
    pointerEvents: "none",
    position: "absolute",
    top: "0",
    width: "5",
    _before: {
      background: "bg.default",
      borderColor: "colorPalette.default",
      borderRadius: "full",
      borderWidth: "2px",
      boxShadow: "sm",
      content: '""',
      height: "5",
      left: "0",
      position: "absolute",
      top: "-1",
      width: "5",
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
      height: "1.5",
      left: "0",
      position: "absolute",
      top: "4",
      width: "1px",
    },
  }),
  valueText: css({
    alignItems: "center",
    color: "fg.default",
    display: "flex",
    fontSize: "2xl",
    fontVariantNumeric: "tabular-nums",
    fontWeight: "semibold",
    inset: "0",
    justifyContent: "center",
    lineHeight: "2rem",
    pointerEvents: "none",
    position: "absolute",
  }),
};
