/** Park UI's `colorPicker` slot recipe (Park UI, MIT) as Panda atomic styles. */
import { css } from "../../styled-system/css";

import { inputRecipe } from "../input/input-recipe";
import { iconButtonRecipe } from "../button/button-recipe";

/** One class name per slot. */
export const colorPickerClasses = {
  root: css({ display: "flex", flexDirection: "column", gap: "1.5" }),
  label: css({
    color: "fg.default",
    fontWeight: "medium",
    fontSize: "sm",
    lineHeight: "1.25rem",
  }),
  control: css({ display: "flex", flexDirection: "row", gap: "2" }),
  content: css({
    background: "bg.default",
    borderRadius: "l3",
    boxShadow: "lg",
    // Not in Park: the parts are spaced here (its demo uses a stack), and the text has a color.
    color: "fg.default",
    display: "flex",
    flexDirection: "column",
    gap: "3",
    maxWidth: "sm",
    padding: "4",
    zIndex: "dropdown",
    _open: { animation: "fadeIn 0.25s ease-out" },
    _closed: { animation: "fadeOut 0.2s ease-out" },
    "&[hidden]": { display: "none" },
  }),
  row: css({
    // Not in Park: eye dropper and sliders, then the fields, side by side.
    alignItems: "center",
    display: "flex",
    gap: "3",
  }),
  sliders: css({ display: "flex", flex: "1", flexDirection: "column", gap: "2" }),
  area: css({ borderRadius: "l2", height: "36", overflow: "hidden" }),
  areaBackground: css({ height: "full" }),
  areaThumb: css({
    borderRadius: "full",
    boxShadow: "white 0px 0px 0px 2px, black 0px 0px 2px 1px",
    outline: "none",
    width: "2.5",
    height: "2.5",
    // Not in Park: a focus ring.
    _focusVisible: { outline: "2px solid", outlineColor: "border.outline", outlineOffset: "2px" },
  }),
  channelSlider: css({ borderRadius: "l2" }),
  channelSliderTrack: css({ borderRadius: "l2", height: "3" }),
  channelSliderThumb: css({
    borderRadius: "full",
    boxShadow: "white 0px 0px 0px 2px, black 0px 0px 2px 1px",
    outline: "none",
    width: "2.5",
    height: "2.5",
    transform: "translate(-50%, -50%)",
    // Not in Park: a focus ring.
    _focusVisible: { outline: "2px solid", outlineColor: "border.outline", outlineOffset: "2px" },
  }),
  transparencyGrid: css({ borderRadius: "l2" }),
  swatchGroup: css({
    background: "bg.default",
    display: "grid",
    gap: "2",
    gridTemplateColumns: "repeat(7, 1fr)",
  }),
  swatchTrigger: css({ borderRadius: "l2", cursor: "pointer", width: "fit-content" }),
  swatch: css({
    borderRadius: "l2",
    boxShadow:
      "0 0 0 1px var(--colors-border-emphasized), 0 0 0 2px var(--colors-bg-default) inset",
    width: "6",
    height: "6",
  }),
  channelInput: css(inputRecipe.raw({})),
  alphaInput: css(inputRecipe.raw({ size: "sm" }), css.raw({ width: "20" })),
  hexInput: css(inputRecipe.raw({ size: "sm" })),
  trigger: css(iconButtonRecipe.raw({ variant: "outline" })),
  eyeDropperTrigger: css(iconButtonRecipe.raw({ variant: "outline", size: "xs" })),
};
