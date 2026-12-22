/**
 * Park UI's `datePicker` recipe (Park UI, MIT) for Panda, with the compositions of Park's demo:
 * the trigger is an outline icon button, navigation and day cells are ghost `sm` icon buttons,
 * the view trigger is a ghost `sm` button, month and year cells are ghost buttons.
 */
import { css } from "../../styled-system/css";

import { buttonClassName, buttonRecipe, iconButtonRecipe } from "../button/button-recipe";
import { inputRecipe } from "../input/input-recipe";

const IN_RANGE =
  "&:is(:in-range, [data-in-range]):not(:is(:disabled, [data-disabled]):is(:hover, [data-hover]))";

const focusRing = {
  outline: "2px solid",
  outlineOffset: "2px",
  outlineColor: "colorPalette.default",
};

export const datePickerClasses = {
  root: css({ colorPalette: "accent", display: "flex", flexDirection: "column", gap: "1.5" }),
  label: css({ color: "fg.default", fontSize: "sm", lineHeight: "1.25rem", fontWeight: "medium" }),
  control: css({ display: "flex", flexDirection: "row", gap: "2" }),
  /** Kenos' input is a group of segments: Park's input box, focused when a segment is. */
  input: css(
    inputRecipe.raw({}),
    css.raw({
      display: "flex",
      alignItems: "center",
      cursor: "text",
      // Input's focus ring, written out: Panda does not extract styles imported from another file.
      _focusWithin: {
        boxShadow: "0 0 0 1px var(--colors-color-palette-default)",
        borderColor: "colorPalette.default",
      },
      // Kenos sets width, padding and background inline on each segment, hence `!important`.
      "& [data-segment]": {
        borderRadius: "l1",
        boxSizing: "content-box",
        caretColor: "transparent",
        paddingInline: "0.5 !important",
        _selection: { background: "transparent" },
      },
      "& [data-segment]:focus": {
        background: "colorPalette.default !important",
        color: "colorPalette.fg",
        "&::placeholder": { color: "colorPalette.fg" },
      },
      "& [data-separator]": { color: "fg.muted", userSelect: "none" },
    }),
  ),
  trigger: buttonClassName({ variant: "outline" }, iconButtonRecipe),
  /**
   * Kenos' content is the floating element: Floating UI positions it with `transform`. Park's
   * box and its `fadeIn` (which animates `transform` too) go on a div inside, as Ark's
   * positioner / content pair, so the animation does not undo the position.
   */
  positioner: css({ zIndex: "dropdown" }),
  content: css({
    background: "bg.default",
    borderRadius: "l3",
    boxShadow: "lg",
    display: "flex",
    flexDirection: "column",
    gap: "3",
    padding: "4",
    width: "344px",
    // Kenos mounts the content on open and unmounts it on close: fade in on mount.
    animation: "fadeIn 0.25s ease-out",
  }),
  view: css({ display: "flex", flexDirection: "column", gap: "3" }),
  viewControl: css({ display: "flex", gap: "2", justifyContent: "space-between" }),
  navTrigger: buttonClassName({ variant: "ghost", size: "sm" }, iconButtonRecipe),
  viewTrigger: buttonClassName({ variant: "ghost", size: "sm" }),
  table: css({
    width: "full",
    borderCollapse: "separate",
    borderSpacing: "var(--spacing-1)",
    margin: "calc(var(--spacing-1) * -1)",
  }),
  tableHeaderRow: css({
    "& > th": {
      color: "fg.muted",
      height: "10",
      fontSize: "sm",
      lineHeight: "1.25rem",
      fontWeight: "semibold",
    },
  }),
  /** Kenos' focusable day cell; its ring is drawn on the trigger inside. */
  tableCell: `group ${css({ textAlign: "center", outline: "none" })}`,
  tableCellTrigger: css(
    iconButtonRecipe.raw({ variant: "ghost", size: "sm" }),
    css.raw({
      width: "100%",
      _groupFocusVisible: focusRing,
      // Days of the adjacent months: faded, as Park's (disabled) outside-range days.
      "&[data-outside-month]": { color: "fg.disabled" },
      // Park's in-range background wins over hover and selected (it comes later in Park's CSS),
      // but not over disabled + hover. Spelled out so it does not hang on rule order.
      [IN_RANGE]: { background: "bg.muted" },
      _today: {
        _before: {
          color: "colorPalette.default",
          position: "absolute",
          content: '"−"',
          marginTop: "6",
        },
      },
      _selected: { _before: { color: "colorPalette.fg" } },
    }),
  ),
  /** Month and year cells. */
  cellTrigger: css(buttonRecipe.raw({ variant: "ghost" }), css.raw({ width: "100%" })),
  cellGrid: css({ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "1" }),
};

export type DatePickerClasses = typeof datePickerClasses;
