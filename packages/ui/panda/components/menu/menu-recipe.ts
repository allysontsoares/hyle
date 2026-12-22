/**
 * Park UI's `menu` slot recipe (Park UI, MIT) as a Panda atomic slot recipe, plus the slots of the
 * branches that expand in place, which Park does not have.
 */
import { css, sva } from "../../styled-system/css";

import type { MenuSize } from "../../../shared/spec/menu.spec";

export type { MenuSize };

const row = css.raw({
  alignItems: "center",
  borderRadius: "l1",
  cursor: "pointer",
  display: "flex",
  flexShrink: "0",
  // Not in Park, which leaves icon and text to the caller.
  gap: "2",
  outline: "none",
  transitionDuration: "fast",
  transitionProperty: "background, color",
  transitionTimingFunction: "default",
  "& :where(svg)": { color: "fg.muted", flexShrink: "0" },
  "&:is(:hover, [data-hover], [data-highlighted]):not([data-disabled])": {
    background: "bg.muted",
  },
  "&:is(:hover, [data-hover]):not([data-disabled], [data-danger]) :where(svg)": {
    color: "fg.default",
  },
  "&[data-disabled]": { color: "fg.disabled", cursor: "not-allowed" },
  "&[data-disabled] :where(svg)": { color: "fg.disabled" },
});

/** An open branch stays tinted, to tie the row to its indented children. */
const expanded = css.raw({
  "&[aria-expanded=true]:not(:hover, [data-hover], [data-highlighted])": {
    background: "bg.subtle",
  },
});

export const menuRecipe = sva({
  slots: [
    "positioner",
    "content",
    "list",
    "item",
    "itemGroup",
    "itemGroupLabel",
    "separator",
    "branch",
    "triggerItem",
    "groupTriggerItem",
    "branchIndicator",
    "branchContent",
    "branchList",
  ],
  base: {
    positioner: { zIndex: "dropdown" },
    content: {
      background: "bg.default",
      borderRadius: "l2",
      boxShadow: "lg",
      // Not in Park, which relies on the page: in a portal, text would take the body color.
      color: "fg.default",
      display: "flex",
      flexDirection: "column",
      // Park sizes the box as `100% + 2rem`, wider than the positioner: it would not line up
      // with the trigger's end. A long menu scrolls inside the room there is.
      maxHeight: "var(--available-height)",
      minWidth: "48",
      outline: "none",
      zIndex: "dropdown",
      "&[hidden]": { display: "none" },
      _open: { animation: "fadeIn 0.25s ease-out" },
      _closed: { animation: "fadeOut 0.2s ease-out" },
    },
    list: { display: "flex", flexDirection: "column", gap: "1" },
    item: {
      ...row,
      fontSize: "sm",
      fontWeight: "medium",
      lineHeight: "1.25rem",
      "&[data-danger]:not([data-disabled])": { color: "red.text" },
      "&[data-danger]:not([data-disabled]) :where(svg)": { color: "red.text" },
      "&[data-danger]:is(:hover, [data-hover], [data-highlighted]):not([data-disabled])": {
        background: "red.a3",
      },
    },
    itemGroup: { display: "flex", flexDirection: "column", flexShrink: "0" },
    itemGroupLabel: { fontSize: "sm", fontWeight: "semibold", lineHeight: "1.25rem" },
    separator: {
      background: "border.subtle",
      borderWidth: "0",
      flexShrink: "0",
      height: "1px",
      marginInline: "2.5",
    },
    branch: { display: "flex", flexDirection: "column", flexShrink: "0" },
    triggerItem: {
      ...row,
      ...expanded,
      fontSize: "sm",
      fontWeight: "semibold",
      lineHeight: "1.25rem",
    },
    /** A first-level branch that reads as a section title; its children are not indented. */
    groupTriggerItem: {
      ...row,
      color: "fg.muted",
      fontSize: "xs",
      fontWeight: "semibold",
      letterSpacing: "wider",
      lineHeight: "1rem",
      textTransform: "uppercase",
    },
    branchIndicator: {
      marginInlineStart: "auto",
      transitionDuration: "normal",
      transitionProperty: "transform",
      transitionTimingFunction: "default",
      "[aria-expanded=false] > &": { transform: "rotate(-90deg)" },
    },
    branchContent: {
      overflow: "hidden",
      _open: { animation: "collapse-in" },
      _closed: { animation: "collapse-out" },
      _motionReduce: { animation: "none" },
    },
    branchList: {
      display: "flex",
      flexDirection: "column",
      gap: "1",
      // Padding, not a gap in the branch: it has to collapse with the content.
      paddingTop: "1",
      "&[data-indent]": {
        borderColor: "border.subtle",
        borderInlineStartWidth: "1px",
        marginTop: "1",
        paddingTop: "0",
      },
    },
  },
  variants: {
    size: {
      xs: {
        content: { paddingBlock: "1" },
        item: {
          height: "8",
          marginInline: "1",
          paddingInline: "1.5",
          "& :where(svg)": { width: "4", height: "4" },
        },
        triggerItem: {
          height: "8",
          marginInline: "1",
          paddingInline: "1.5",
          "& :where(svg)": { width: "4", height: "4" },
        },
        groupTriggerItem: {
          height: "8",
          marginInline: "1",
          paddingInline: "1.5",
          "& :where(svg)": { width: "4", height: "4" },
        },
        itemGroup: { gap: "1" },
        itemGroupLabel: { marginInline: "1", paddingBlock: "1.5", paddingInline: "1.5" },
        branchList: { "&[data-indent]": { marginInlineStart: "4" } },
      },
      sm: {
        content: { paddingBlock: "1" },
        item: {
          height: "9",
          marginInline: "1",
          paddingInline: "2",
          "& :where(svg)": { width: "4", height: "4" },
        },
        triggerItem: {
          height: "9",
          marginInline: "1",
          paddingInline: "2",
          "& :where(svg)": { width: "4", height: "4" },
        },
        groupTriggerItem: {
          height: "9",
          marginInline: "1",
          paddingInline: "2",
          "& :where(svg)": { width: "4", height: "4" },
        },
        itemGroup: { gap: "1" },
        itemGroupLabel: { marginInline: "1", paddingBlock: "2", paddingInline: "2" },
        branchList: { "&[data-indent]": { marginInlineStart: "5" } },
      },
      md: {
        content: { paddingBlock: "1" },
        item: {
          height: "10",
          marginInline: "1",
          paddingInline: "2.5",
          "& :where(svg)": { width: "4", height: "4" },
        },
        triggerItem: {
          height: "10",
          marginInline: "1",
          paddingInline: "2.5",
          "& :where(svg)": { width: "4", height: "4" },
        },
        groupTriggerItem: {
          height: "10",
          marginInline: "1",
          paddingInline: "2.5",
          "& :where(svg)": { width: "4", height: "4" },
        },
        itemGroup: { gap: "1" },
        itemGroupLabel: { marginInline: "1", paddingBlock: "2.5", paddingInline: "2.5" },
        branchList: { "&[data-indent]": { marginInlineStart: "5" } },
      },
      lg: {
        content: { paddingBlock: "1" },
        item: {
          height: "11",
          marginInline: "1",
          paddingInline: "2.5",
          "& :where(svg)": { width: "5", height: "5" },
        },
        triggerItem: {
          height: "11",
          marginInline: "1",
          paddingInline: "2.5",
          "& :where(svg)": { width: "5", height: "5" },
        },
        groupTriggerItem: {
          height: "11",
          marginInline: "1",
          paddingInline: "2.5",
          "& :where(svg)": { width: "5", height: "5" },
        },
        itemGroup: { gap: "1" },
        itemGroupLabel: { marginInline: "1", paddingBlock: "2.5", paddingInline: "2.5" },
        branchList: { "&[data-indent]": { marginInlineStart: "6" } },
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function menuClasses(props: { size?: MenuSize | undefined } = {}) {
  return menuRecipe(props);
}
