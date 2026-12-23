/** Park UI's `tagsInput` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. */
import { sva } from "../../styled-system/css";

import type { TagsInputSize } from "../../../shared/spec/tags-input.spec";

export type { TagsInputSize };

export const tagsInputRecipe = sva({
  slots: ["root", "label", "control", "input", "itemPreview", "itemDeleteTrigger", "itemInput"],
  base: {
    root: {
      colorPalette: "accent",
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
      width: "full",
    },
    label: {
      color: "fg.default",
      fontWeight: "medium",
      fontSize: "sm",
      lineHeight: "1.25rem",
    },
    control: {
      alignItems: "center",
      borderColor: "border.default",
      borderRadius: "l2",
      borderWidth: "1px",
      display: "flex",
      flexWrap: "wrap",
      outline: "0",
      transitionDuration: "normal",
      transitionTimingFunction: "default",
      transitionProperty: "border-color, box-shadow",
      "&:focus-within": {
        borderColor: "colorPalette.default",
        boxShadow: "0 0 0 1px var(--colors-color-palette-default)",
      },
      // Not in Park: disabled and invalid looks.
      _disabled: { cursor: "not-allowed", opacity: 0.4 },
      "&[data-invalid]": { colorPalette: "red", borderColor: "colorPalette.default" },
    },
    input: {
      background: "transparent",
      color: "fg.default",
      flex: "1",
      minWidth: "20",
      outline: "none",
    },
    itemPreview: {
      alignItems: "center",
      borderColor: "border.default",
      borderRadius: "l1",
      borderWidth: "1px",
      color: "fg.default",
      display: "inline-flex",
      fontWeight: "medium",
      _highlighted: {
        borderColor: "colorPalette.default",
        boxShadow: "0 0 0 1px var(--colors-color-palette-default)",
      },
      "&[hidden]": { display: "none" },
    },
    itemDeleteTrigger: {
      // Not in Park, which uses a button as tall as the tag's field.
      borderRadius: "l1",
      color: "fg.muted",
      cursor: "pointer",
      "& svg": { width: "3.5", height: "3.5" },
      _hover: { color: "fg.default" },
      _disabled: { cursor: "not-allowed" },
    },
    itemInput: { background: "transparent", color: "fg.default", outline: "none" },
  },
  variants: {
    size: {
      md: {
        root: { gap: "1.5" },
        control: {
          fontSize: "md",
          gap: "1.5",
          minWidth: "10",
          paddingBlock: "7px",
          paddingInline: "3",
        },
        itemPreview: {
          fontSize: "sm",
          lineHeight: "1.25rem",
          gap: "1",
          height: "6",
          paddingInlineEnd: "1",
          paddingInlineStart: "2",
        },
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function tagsInputClasses(props: { size?: TagsInputSize | undefined } = {}) {
  return tagsInputRecipe(props);
}
