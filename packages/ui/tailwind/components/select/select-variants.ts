/** Park UI's `select` slot recipe (Park UI, MIT) as tailwind-variants slots. Palette: accent. */
import type { SelectSize, SelectVariant } from "../../../shared/spec/select.spec";
import { tv } from "../utils/tv";

export type { SelectSize, SelectVariant };

export const selectVariants = tv({
  slots: {
    root: "palette-accent flex flex-col gap-1.5 relative w-full",
    label: "text-fg-default font-medium",
    trigger: [
      "appearance-none inline-flex items-center justify-between relative w-full",
      "rounded-l2 border-border-default text-fg-default cursor-pointer [outline:0]",
      "transition-[background,box-shadow,border-color] duration-(--durations-normal) ease-default",
      "[&_svg]:text-fg-subtle",
      // Kenos marks the value, not the trigger, while the placeholder shows.
      "[&:is([data-placeholder-shown],:has([data-placeholder])):not([data-disabled])]:text-fg-subtle",
      "disabled:text-fg-disabled disabled:cursor-not-allowed disabled:[&_svg]:text-fg-disabled",
    ],
    indicator: "shrink-0",
    clearTrigger: "text-fg-subtle cursor-pointer [&_svg]:size-4",
    /** Kenos' content: Floating UI places it with `transform`, so Park's box animates inside it. */
    positioner: "outline-none z-(--z-index-dropdown)",
    content: [
      // Again here: in a portal, the root's palette and the page's text color do not reach it.
      "palette-accent text-fg-default",
      "animate-[fadeIn_0.25s_ease-out] bg-bg-default rounded-l2 [box-shadow:var(--shadows-lg)] flex flex-col",
      // Opened by keyboard, the focus is on the list inside.
      "[&:is([data-focus-visible],:has(:focus-visible))]:[outline:2px_solid_var(--colors-border-outline)]",
      "[&:is([data-focus-visible],:has(:focus-visible))]:outline-offset-2",
    ],
    list: "outline-none",
    itemGroupLabel: "text-sm leading-5 font-semibold",
    // Park repeats `fg.default` per state; the box already sets it, and repeating it would undo
    // the disabled color on a selected item.
    item: [
      "flex items-center justify-between rounded-l1 cursor-pointer outline-none",
      "transition-[background,color] duration-(--durations-fast) ease-default",
      "hover:bg-gray-a3 highlighted:bg-gray-a3",
      "disabled:text-fg-disabled disabled:cursor-not-allowed disabled:hover:bg-transparent",
    ],
    itemIndicator: "text-palette-default",
  },
  variants: {
    variant: {
      outline: {
        trigger:
          "border focus:[box-shadow:0_0_0_1px_var(--colors-color-palette-default)] focus:border-palette-default",
      },
      ghost: { trigger: "hover:bg-gray-a3 focus:bg-gray-a3" },
    },
    size: {
      sm: {
        label: "text-sm leading-5",
        trigger: "text-sm gap-2 h-9 min-w-9 px-2.5 [&_svg]:size-4",
        content: "gap-1 p-0.5",
        itemGroupLabel: "py-1.5 px-2",
        item: "text-sm leading-5 h-9 px-2",
        itemIndicator: "[&_svg]:size-4",
      },
      md: {
        label: "text-sm leading-5",
        trigger: "text-md gap-2 h-10 min-w-10 px-3 [&_svg]:size-4",
        content: "gap-1 p-1",
        itemGroupLabel: "py-1.5 px-2",
        item: "text-md leading-6 h-10 px-2",
        itemIndicator: "[&_svg]:size-4",
      },
      lg: {
        label: "text-sm leading-5",
        trigger: "text-md gap-2 h-11 min-w-11 px-3.5 [&_svg]:size-5",
        content: "gap-1 p-1.5",
        itemGroupLabel: "py-1.5 px-2",
        item: "text-md leading-6 h-11 px-2",
        itemIndicator: "[&_svg]:size-5",
      },
    },
  },
  defaultVariants: { variant: "outline", size: "md" },
});

/** One class name per slot. */
export function selectClasses(props: {
  variant?: SelectVariant | undefined;
  size?: SelectSize | undefined;
}) {
  const s = selectVariants(props);
  return {
    root: s.root(),
    label: s.label(),
    trigger: s.trigger(),
    indicator: s.indicator(),
    clearTrigger: s.clearTrigger(),
    positioner: s.positioner(),
    content: s.content(),
    list: s.list(),
    itemGroupLabel: s.itemGroupLabel(),
    item: s.item(),
    itemIndicator: s.itemIndicator(),
  };
}
