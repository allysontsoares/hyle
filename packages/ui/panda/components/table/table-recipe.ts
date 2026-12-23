/** Park UI's `table` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. */
import { sva } from "../../styled-system/css";

import type { TableVariant, TableSize } from "../../../shared/spec/table.spec";

export type { TableVariant, TableSize };

export const tableRecipe = sva({
  slots: ["root", "head", "body", "footer", "row", "header", "cell", "caption"],
  base: {
    root: { captionSide: "bottom", width: "full" },
    head: {},
    body: { "& tr:last-child": { borderBottomWidth: "0" } },
    footer: {
      // Park leaves the color to the page, which may have it as the text's.
      borderColor: "border.subtle",
      borderTopWidth: "1px",
      fontWeight: "medium",
      "& tr:last-child": { borderBottomWidth: "0" },
    },
    row: {
      borderBottomWidth: "1px",
      borderColor: "border.subtle",
      transitionDuration: "normal",
      transitionTimingFunction: "default",
      transitionProperty: "background, color",
    },
    header: {
      color: "fg.muted",
      fontWeight: "medium",
      textAlign: "left",
      verticalAlign: "middle",
    },
    cell: { verticalAlign: "middle" },
    caption: { color: "fg.subtle" },
  },
  variants: {
    variant: {
      plain: {
        row: {
          _hover: { background: "bg.subtle" },
          _selected: { background: "bg.muted", _hover: { background: "bg.muted" } },
        },
      },
      outline: {
        root: { borderColor: "border.subtle", borderWidth: "1px" },
        head: { background: "bg.subtle" },
      },
    },
    size: {
      sm: {
        root: { fontSize: "sm", lineHeight: "1.25rem" },
        header: { height: "11", paddingInline: "3" },
        cell: { height: "11", paddingInline: "3" },
        caption: { marginTop: "4" },
      },
      md: {
        root: { fontSize: "sm", lineHeight: "1.25rem" },
        header: { height: "11", paddingInline: "4" },
        cell: { height: "14", paddingInline: "4" },
        caption: { marginTop: "4" },
      },
    },
  },
  defaultVariants: { variant: "plain", size: "md" },
});

/** One class name per slot. */
export function tableClasses(
  props: { variant?: TableVariant | undefined; size?: TableSize | undefined } = {},
) {
  return tableRecipe(props);
}
