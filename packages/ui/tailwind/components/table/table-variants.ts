/** Park UI's `table` slot recipe (Park UI, MIT) as tailwind-variants slots. */
import type { TableVariant, TableSize } from "../../../shared/spec/table.spec";
import { tv } from "../utils/tv";

export type { TableVariant, TableSize };

export const tableVariants = tv({
  slots: {
    root: "[caption-side:bottom] w-full",
    head: "",
    body: "[&_tr:last-child]:border-b-0",
    footer: [
      // Park leaves the color to the page, which may have it as the text's.
      "border-border-subtle border-t font-medium",
      "[&_tr:last-child]:border-b-0",
    ],
    row: [
      "border-b border-border-subtle duration-(--durations-normal) ease-default",
      "[transition-property:background,color]",
    ],
    header: "text-fg-muted font-medium text-left align-middle",
    cell: "align-middle",
    caption: "text-fg-subtle",
  },
  variants: {
    variant: {
      plain: { row: ["hover:bg-bg-subtle", "selected:bg-bg-muted selected:hover:bg-bg-muted"] },
      outline: { root: "border-border-subtle border", head: "bg-bg-subtle" },
    },
    size: {
      sm: { root: "text-sm leading-5", header: "h-11 px-3", cell: "h-11 px-3", caption: "mt-4" },
      md: { root: "text-sm leading-5", header: "h-11 px-4", cell: "h-14 px-4", caption: "mt-4" },
    },
  },
  defaultVariants: { variant: "plain", size: "md" },
});

/** One class name per slot. */
export function tableClasses(
  props: { variant?: TableVariant | undefined; size?: TableSize | undefined } = {},
) {
  const s = tableVariants(props);
  return {
    root: s.root(),
    head: s.head(),
    body: s.body(),
    footer: s.footer(),
    row: s.row(),
    header: s.header(),
    cell: s.cell(),
    caption: s.caption(),
  };
}
