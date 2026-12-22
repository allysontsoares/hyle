/**
 * Park UI's `menu` slot recipe (Park UI, MIT) as tailwind-variants slots, plus the slots of the
 * branches that expand in place, which Park does not have.
 */
import type { MenuSize } from "../../../shared/spec/menu.spec";
import { tv } from "../utils/tv";

export type { MenuSize };

const row = [
  // Not in Park, which leaves icon and text to the caller: the gap.
  "flex shrink-0 items-center gap-2 rounded-l1 cursor-pointer outline-none",
  "transition-[background,color] duration-(--durations-fast) ease-default",
  "[&_:where(svg)]:text-fg-muted [&_:where(svg)]:shrink-0",
  "[&:is(:hover,[data-hover],[data-highlighted]):not([data-disabled])]:bg-bg-muted",
  "[&:is(:hover,[data-hover]):not([data-disabled],[data-danger])_:where(svg)]:text-fg-default",
  "[&[data-disabled]]:text-fg-disabled [&[data-disabled]]:cursor-not-allowed",
  "[&[data-disabled]_:where(svg)]:text-fg-disabled",
];

const rowSizes = {
  xs: "h-8 mx-1 px-1.5 [&_:where(svg)]:size-4",
  sm: "h-9 mx-1 px-2 [&_:where(svg)]:size-4",
  md: "h-10 mx-1 px-2.5 [&_:where(svg)]:size-4",
  lg: "h-11 mx-1 px-2.5 [&_:where(svg)]:size-5",
};

export const menuVariants = tv({
  slots: {
    positioner: "z-(--z-index-dropdown)",
    content: [
      "bg-bg-default rounded-l2 [box-shadow:var(--shadows-lg)] flex flex-col outline-none",
      "z-(--z-index-dropdown) [&[hidden]]:hidden",
      // Not in Park, which relies on the page: in a portal, text would take the body color.
      "text-fg-default",
      // Park sizes the box as `100% + 2rem`, wider than the positioner: it would not line up
      // with the trigger's end. A long menu scrolls inside the room there is.
      "min-w-48 max-h-(--available-height)",
      "open:animate-[fadeIn_0.25s_ease-out] closed:animate-[fadeOut_0.2s_ease-out]",
    ],
    list: "flex flex-col gap-1",
    item: [
      ...row,
      "text-sm leading-5 font-medium",
      "[&[data-danger]:not([data-disabled])]:text-red-text",
      "[&[data-danger]:not([data-disabled])_:where(svg)]:text-red-text",
      "[&[data-danger]:is(:hover,[data-hover],[data-highlighted]):not([data-disabled])]:bg-red-a3",
    ],
    itemGroup: "flex flex-col shrink-0",
    itemGroupLabel: "text-sm leading-5 font-semibold",
    separator: "bg-border-subtle border-0 shrink-0 h-px mx-2.5",
    branch: "flex flex-col shrink-0",
    triggerItem: [
      ...row,
      "text-sm leading-5 font-semibold",
      // An open branch stays tinted, to tie the row to its indented children.
      "[&[aria-expanded=true]:not(:hover,[data-hover],[data-highlighted])]:bg-bg-subtle",
    ],
    /** A first-level branch that reads as a section title; its children are not indented. */
    groupTriggerItem: [
      ...row,
      "text-fg-muted text-xs leading-4 font-semibold tracking-wider uppercase",
    ],
    branchIndicator: [
      "ms-auto transition-[transform] duration-(--durations-normal) ease-default",
      "[[aria-expanded=false]>&]:[transform:rotate(-90deg)]",
    ],
    branchContent: [
      "overflow-hidden open:animate-collapse-in closed:animate-collapse-out",
      "motion-reduce:open:animate-none motion-reduce:closed:animate-none",
    ],
    branchList: [
      // Padding, not a gap in the branch: it has to collapse with the content.
      "flex flex-col gap-1 pt-1",
      "[&[data-indent]]:border-s [&[data-indent]]:border-border-subtle",
      "[&[data-indent]]:mt-1 [&[data-indent]]:pt-0",
    ],
  },
  variants: {
    size: {
      xs: {
        content: "py-1",
        item: rowSizes.xs,
        triggerItem: rowSizes.xs,
        groupTriggerItem: rowSizes.xs,
        itemGroup: "gap-1",
        itemGroupLabel: "mx-1 py-1.5 px-1.5",
        branchList: "[&[data-indent]]:ms-4",
      },
      sm: {
        content: "py-1",
        item: rowSizes.sm,
        triggerItem: rowSizes.sm,
        groupTriggerItem: rowSizes.sm,
        itemGroup: "gap-1",
        itemGroupLabel: "mx-1 py-2 px-2",
        branchList: "[&[data-indent]]:ms-5",
      },
      md: {
        content: "py-1",
        item: rowSizes.md,
        triggerItem: rowSizes.md,
        groupTriggerItem: rowSizes.md,
        itemGroup: "gap-1",
        itemGroupLabel: "mx-1 py-2.5 px-2.5",
        branchList: "[&[data-indent]]:ms-5",
      },
      lg: {
        content: "py-1",
        item: rowSizes.lg,
        triggerItem: rowSizes.lg,
        groupTriggerItem: rowSizes.lg,
        itemGroup: "gap-1",
        itemGroupLabel: "mx-1 py-2.5 px-2.5",
        branchList: "[&[data-indent]]:ms-6",
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function menuClasses(props: { size?: MenuSize | undefined } = {}) {
  const s = menuVariants(props);
  return {
    positioner: s.positioner(),
    content: s.content(),
    list: s.list(),
    item: s.item(),
    itemGroup: s.itemGroup(),
    itemGroupLabel: s.itemGroupLabel(),
    separator: s.separator(),
    branch: s.branch(),
    triggerItem: s.triggerItem(),
    groupTriggerItem: s.groupTriggerItem(),
    branchIndicator: s.branchIndicator(),
    branchContent: s.branchContent(),
    branchList: s.branchList(),
  };
}
