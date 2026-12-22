/** Park UI's `select` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. Palette: accent. */
import { sva } from "../../styled-system/css";

import type { SelectSize, SelectVariant } from "../../../shared/spec/select.spec";

export type { SelectSize, SelectVariant };

export const selectRecipe = sva({
  slots: [
    "root",
    "label",
    "trigger",
    "indicator",
    "clearTrigger",
    "positioner",
    "content",
    "list",
    "itemGroupLabel",
    "item",
    "itemIndicator",
  ],
  base: {
    root: {
      colorPalette: "accent",
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
      position: "relative",
      width: "full",
    },
    label: { color: "fg.default", fontWeight: "medium" },
    trigger: {
      appearance: "none",
      alignItems: "center",
      borderColor: "border.default",
      borderRadius: "l2",
      color: "fg.default",
      cursor: "pointer",
      display: "inline-flex",
      justifyContent: "space-between",
      outline: "0",
      position: "relative",
      transitionDuration: "normal",
      transitionProperty: "background, box-shadow, border-color",
      transitionTimingFunction: "default",
      width: "full",
      "& svg": { color: "fg.subtle" },
      // Kenos marks the value, not the trigger, while the placeholder shows.
      "&:is([data-placeholder-shown], :has([data-placeholder])):not([data-disabled])": {
        color: "fg.subtle",
      },
      _disabled: { color: "fg.disabled", cursor: "not-allowed", "& svg": { color: "fg.disabled" } },
    },
    indicator: { flexShrink: "0" },
    clearTrigger: { color: "fg.subtle", cursor: "pointer", "& svg": { width: "4", height: "4" } },
    /** Kenos' content: Floating UI places it with `transform`, so Park's box animates inside it. */
    positioner: { outline: "none", zIndex: "dropdown" },
    content: {
      // Again here: in a portal, the root's palette and the page's text color do not reach it.
      colorPalette: "accent",
      color: "fg.default",
      animation: "fadeIn 0.25s ease-out",
      background: "bg.default",
      borderRadius: "l2",
      boxShadow: "lg",
      display: "flex",
      flexDirection: "column",
      // Opened by keyboard, the focus is on the list inside.
      "&:is([data-focus-visible], :has(:focus-visible))": {
        outline: "2px solid",
        outlineColor: "border.outline",
        outlineOffset: "2px",
      },
    },
    list: { outline: "none" },
    itemGroupLabel: { fontSize: "sm", fontWeight: "semibold", lineHeight: "1.25rem" },
    // Park repeats `fg.default` per state; the box already sets it, and repeating it would undo
    // the disabled color on a selected item.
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
      _hover: { background: "gray.a3" },
      _highlighted: { background: "gray.a3" },
      _disabled: {
        color: "fg.disabled",
        cursor: "not-allowed",
        _hover: { background: "transparent" },
      },
    },
    itemIndicator: { color: "colorPalette.default" },
  },
  variants: {
    variant: {
      outline: {
        trigger: {
          borderWidth: "1px",
          _focus: {
            boxShadow: "0 0 0 1px var(--colors-color-palette-default)",
            borderColor: "colorPalette.default",
          },
        },
      },
      ghost: { trigger: { _hover: { background: "gray.a3" }, _focus: { background: "gray.a3" } } },
    },
    size: {
      sm: {
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        trigger: {
          fontSize: "sm",
          gap: "2",
          height: "9",
          minWidth: "9",
          paddingInline: "2.5",
          "& svg": { width: "4", height: "4" },
        },
        content: { gap: "1", padding: "0.5" },
        itemGroupLabel: { paddingBlock: "1.5", paddingInline: "2" },
        item: { fontSize: "sm", height: "9", lineHeight: "1.25rem", paddingInline: "2" },
        itemIndicator: { "& svg": { width: "4", height: "4" } },
      },
      md: {
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        trigger: {
          fontSize: "md",
          gap: "2",
          height: "10",
          minWidth: "10",
          paddingInline: "3",
          "& svg": { width: "4", height: "4" },
        },
        content: { gap: "1", padding: "1" },
        itemGroupLabel: { paddingBlock: "1.5", paddingInline: "2" },
        item: { fontSize: "md", height: "10", lineHeight: "1.5rem", paddingInline: "2" },
        itemIndicator: { "& svg": { width: "4", height: "4" } },
      },
      lg: {
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        trigger: {
          fontSize: "md",
          gap: "2",
          height: "11",
          minWidth: "11",
          paddingInline: "3.5",
          "& svg": { width: "5", height: "5" },
        },
        content: { gap: "1", padding: "1.5" },
        itemGroupLabel: { paddingBlock: "1.5", paddingInline: "2" },
        item: { fontSize: "md", height: "11", lineHeight: "1.5rem", paddingInline: "2" },
        itemIndicator: { "& svg": { width: "5", height: "5" } },
      },
    },
  },
  defaultVariants: { variant: "outline", size: "md" },
});

export function selectClasses(props: {
  variant?: SelectVariant | undefined;
  size?: SelectSize | undefined;
}) {
  return selectRecipe(props);
}
