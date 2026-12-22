/** Park UI's `combobox` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. */
import { css, sva } from "../../styled-system/css";

import type { ComboboxSize } from "../../../shared/spec/combobox.spec";
import { iconButtonRecipe } from "../button/button-recipe";
import { inputClassName } from "../input/input-recipe";

export type { ComboboxSize };

export const comboboxRecipe = sva({
  slots: [
    "root",
    "label",
    "control",
    "trigger",
    "clearTrigger",
    "positioner",
    "content",
    "list",
    "itemGroup",
    "itemGroupLabel",
    "item",
    "itemIndicator",
    "empty",
  ],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "1.5", width: "full" },
    label: { color: "fg.default", fontWeight: "medium" },
    control: { position: "relative" },
    trigger: { bottom: "0", color: "fg.muted", position: "absolute", top: "0" },
    clearTrigger: { color: "fg.subtle", cursor: "pointer", "& svg": { width: "4", height: "4" } },
    /** Kenos' content: Floating UI places it with `transform`, so Park's box animates inside it. */
    positioner: { outline: "none", zIndex: "dropdown" },
    content: {
      // Not in Park, which relies on the page: a portal gets neither a palette nor the text color.
      colorPalette: "accent",
      color: "fg.default",
      animation: "fadeIn 0.25s ease-out",
      background: "bg.default",
      borderRadius: "l2",
      boxShadow: "lg",
      display: "flex",
      flexDirection: "column",
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "border.outline",
        outlineOffset: "2px",
      },
    },
    list: { outline: "none" },
    // Kenos hides filtered items one by one; hide the group (and its label) with the last.
    itemGroup: { "&:not(:has([role=option]:not([data-hidden])))": { display: "none" } },
    itemGroupLabel: { fontSize: "sm", fontWeight: "semibold", lineHeight: "1.25rem" },
    item: {
      alignItems: "center",
      borderRadius: "l1",
      cursor: "pointer",
      display: "flex",
      justifyContent: "space-between",
      outline: "none",
      transitionDuration: "fast",
      transitionProperty: "background, color",
      transitionTimingFunction: "default",
      _hover: { background: "bg.muted" },
      _highlighted: { background: "bg.muted" },
      _disabled: {
        color: "fg.disabled",
        cursor: "not-allowed",
        _hover: { background: "transparent" },
      },
    },
    itemIndicator: { color: "colorPalette.default" },
    // Park leaves this slot unstyled; spaced like the items it replaces.
    empty: { color: "fg.muted", paddingBlock: "1.5", paddingInline: "2" },
  },
  variants: {
    size: {
      sm: {
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        trigger: { right: "2.5" },
        content: { gap: "1", padding: "0.5" },
        itemGroupLabel: { paddingBlock: "1.5", paddingInline: "2" },
        item: { fontSize: "sm", height: "9", lineHeight: "1.25rem", paddingInline: "2" },
        itemIndicator: { "& svg": { width: "4", height: "4" } },
        empty: { fontSize: "sm", lineHeight: "1.25rem" },
      },
      md: {
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        trigger: { right: "3" },
        content: { gap: "1", padding: "1" },
        itemGroupLabel: { paddingBlock: "1.5", paddingInline: "2" },
        item: { fontSize: "md", height: "10", lineHeight: "1.5rem", paddingInline: "2" },
        itemIndicator: { "& svg": { width: "4", height: "4" } },
        empty: { fontSize: "md", lineHeight: "1.5rem" },
      },
      lg: {
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        trigger: { right: "3.5" },
        content: { gap: "1", padding: "1.5" },
        itemGroupLabel: { paddingBlock: "1.5", paddingInline: "2" },
        item: { fontSize: "md", height: "11", lineHeight: "1.5rem", paddingInline: "2" },
        itemIndicator: { "& svg": { width: "5", height: "5" } },
        empty: { fontSize: "md", lineHeight: "1.5rem" },
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot; the input and the trigger add Hylē's Input and IconButton. */
export function comboboxClasses({ size = "md" }: { size?: ComboboxSize | undefined } = {}) {
  return {
    ...comboboxRecipe({ size }),
    input: inputClassName({ size }),
    trigger: css(
      iconButtonRecipe.raw({ variant: "link", size: "xs" }),
      comboboxRecipe.raw({ size }).trigger,
    ),
  };
}
