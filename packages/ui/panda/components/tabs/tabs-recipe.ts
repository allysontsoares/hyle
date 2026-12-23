/**
 * Park UI's `tabs` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. Its CSS leaves out
 * the trigger's height and padding (compound variants): here they follow the button's scale.
 */
import { sva } from "../../styled-system/css";

import type { TabsVariant, TabsSize } from "../../../shared/spec/tabs.spec";

export type { TabsVariant, TabsSize };

export const tabsRecipe = sva({
  slots: ["root", "list", "trigger", "content", "indicator"],
  base: {
    root: {
      colorPalette: "accent",
      display: "flex",
      width: "full",
      "&[data-orientation=horizontal]": { flexDirection: "column" },
      "&[data-orientation=vertical]": { flexDirection: "row" },
    },
    list: {
      display: "flex",
      flexShrink: "0",
      overflow: "auto",
      position: "relative",
      scrollbarWidth: "none",
      "&::-webkit-scrollbar": { display: "none" },
      "&[data-orientation=horizontal]": { flexDirection: "row" },
      "&[data-orientation=vertical]": { flexDirection: "column" },
    },
    trigger: {
      alignItems: "center",
      color: "fg.muted",
      cursor: "pointer",
      display: "inline-flex",
      flexShrink: "0",
      fontWeight: "semibold",
      gap: "2",
      justifyContent: "center",
      outline: "none",
      transitionDuration: "normal",
      transitionTimingFunction: "default",
      transitionProperty: "color, background, border-color",
      whiteSpace: "nowrap",
      zIndex: "1",
      "&[data-orientation=vertical]": { justifyContent: "flex-start" },
      _hover: { color: "fg.muted" },
      _selected: { color: "fg.default", _hover: { color: "fg.default" } },
      _disabled: {
        color: "fg.disabled",
        cursor: "not-allowed",
        _hover: { color: "fg.disabled" },
      },
      // Not in Park: a focus ring.
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "border.outline",
        outlineOffset: "-2px",
      },
    },
    content: { outline: "none" },
    indicator: {},
  },
  variants: {
    variant: {
      enclosed: {
        list: {
          background: "gray.a2",
          borderColor: "border.subtle",
          borderRadius: "l3",
          borderWidth: "1px",
          paddingInline: "1",
          _dark: { background: "bg.canvas" },
          "&[data-orientation=horizontal]": { alignItems: "center" },
          "&[data-orientation=vertical]": { height: "fit-content", paddingBlock: "1" },
        },
        content: {
          "&[data-orientation=horizontal]": { paddingTop: "4" },
          "&[data-orientation=vertical]": { paddingInlineStart: "4" },
        },
        indicator: {
          background: "bg.default",
          borderRadius: "l2",
          boxShadow: "xs",
          height: "var(--height)",
          width: "var(--width)",
          _dark: { background: "bg.subtle" },
        },
      },
      line: {
        list: {
          "&[data-orientation=horizontal]": {
            boxShadow: "0 -1px 0 0 inset var(--colors-border-default)",
            gap: "4",
          },
          "&[data-orientation=vertical]": {
            boxShadow: "1px 0 0 0 inset var(--colors-border-default)",
            gap: "1",
          },
        },
        trigger: {
          "&[data-orientation=horizontal]": { paddingBottom: "2.5" },
          "&[data-orientation=vertical]": { paddingInline: "3" },
        },
        content: {
          "&[data-orientation=horizontal]": { paddingTop: "4" },
          "&[data-orientation=vertical]": { paddingInlineStart: "4" },
        },
        indicator: {
          background: "colorPalette.default",
          "&[data-orientation=horizontal]": { bottom: "0", height: "2px", width: "var(--width)" },
          "&[data-orientation=vertical]": { height: "var(--height)", left: "0", width: "2px" },
        },
      },
      outline: {
        list: {
          "&[data-orientation=horizontal]": { marginBottom: "-1px" },
          "&[data-orientation=vertical]": { marginRight: "-1px" },
        },
        trigger: {
          borderColor: "transparent",
          borderWidth: "1px",
          "&[data-orientation=horizontal]": { borderTopRadius: "l2" },
          "&[data-orientation=vertical]": { borderLeftRadius: "l2" },
          _selected: {
            background: "bg.default",
            borderColor: "border.subtle",
            "&[data-orientation=horizontal]": { borderBottomColor: "transparent" },
            "&[data-orientation=vertical]": { borderRightColor: "transparent" },
          },
        },
        content: {
          background: "bg.default",
          borderColor: "border.subtle",
          borderWidth: "1px",
          padding: "4",
          width: "full",
        },
      },
    },
    size: {
      sm: {
        trigger: {
          fontSize: "sm",
          lineHeight: "1.25rem",
          "& svg": { width: "4", height: "4" },
        },
      },
      md: {
        trigger: {
          fontSize: "sm",
          lineHeight: "1.25rem",
          "& svg": { width: "5", height: "5" },
        },
      },
      lg: {
        trigger: {
          fontSize: "md",
          lineHeight: "1.5rem",
          "& svg": { width: "5", height: "5" },
        },
      },
    },
  },
  compoundVariants: [
    {
      variant: "line",
      size: "sm",
      css: { trigger: { height: "9", paddingInline: "1" } },
    },
    {
      variant: "line",
      size: "md",
      css: { trigger: { height: "10", paddingInline: "1" } },
    },
    {
      variant: "line",
      size: "lg",
      css: { trigger: { height: "11", paddingInline: "1" } },
    },
    {
      variant: "enclosed",
      size: "sm",
      css: { trigger: { height: "8", paddingInline: "3" } },
    },
    {
      variant: "enclosed",
      size: "md",
      css: { trigger: { height: "9", paddingInline: "3.5" } },
    },
    {
      variant: "enclosed",
      size: "lg",
      css: { trigger: { height: "10", paddingInline: "4" } },
    },
    {
      variant: "outline",
      size: "sm",
      css: { trigger: { height: "9", paddingInline: "3.5" } },
    },
    {
      variant: "outline",
      size: "md",
      css: { trigger: { height: "10", paddingInline: "4" } },
    },
    {
      variant: "outline",
      size: "lg",
      css: { trigger: { height: "11", paddingInline: "4.5" } },
    },
    {
      variant: "enclosed",
      css: { list: { "&[data-orientation=horizontal]": { paddingBlock: "1" } } },
    },
  ],
  defaultVariants: { variant: "line", size: "md" },
});

/** One class name per slot. */
export function tabsClasses(
  props: { variant?: TabsVariant | undefined; size?: TabsSize | undefined } = {},
) {
  return tabsRecipe(props);
}
