/** Park UI's `combobox` slot recipe (Park UI, MIT) as tailwind-variants slots. */
import type { ComboboxSize } from "../../../shared/spec/combobox.spec";
import { iconButtonVariants } from "../button/button-variants";
import { inputVariants } from "../input/input-variants";
import { tv } from "../utils/tv";

export type { ComboboxSize };

export const comboboxVariants = tv({
  slots: {
    root: "flex flex-col gap-1.5 w-full",
    label: "text-fg-default font-medium",
    control: "relative",
    trigger: "absolute inset-y-0 text-fg-muted",
    clearTrigger: "text-fg-subtle cursor-pointer [&_svg]:size-4",
    /** Kenos' content: Floating UI places it with `transform`, so Park's box animates inside it. */
    positioner: "outline-none z-(--z-index-dropdown)",
    content: [
      // Not in Park, which relies on the page: a portal gets neither a palette nor the text color.
      "palette-accent text-fg-default",
      "animate-[fadeIn_0.25s_ease-out] bg-bg-default rounded-l2 [box-shadow:var(--shadows-lg)] flex flex-col",
      "focus-visible:[outline:2px_solid_var(--colors-border-outline)] focus-visible:outline-offset-2",
    ],
    list: "outline-none",
    // Kenos hides filtered items one by one; hide the group (and its label) with the last.
    itemGroup: "[&:not(:has([role=option]:not([data-hidden])))]:hidden",
    itemGroupLabel: "text-sm leading-5 font-semibold",
    item: [
      "flex items-center justify-between rounded-l1 cursor-pointer outline-none",
      "transition-[background,color] duration-(--durations-fast) ease-default",
      "hover:bg-bg-muted highlighted:bg-bg-muted",
      "disabled:text-fg-disabled disabled:cursor-not-allowed disabled:hover:bg-transparent",
    ],
    itemIndicator: "text-palette-default",
    // Park leaves this slot unstyled; spaced like the items it replaces.
    empty: "text-fg-muted py-1.5 px-2",
  },
  variants: {
    size: {
      sm: {
        label: "text-sm leading-5",
        trigger: "right-2.5",
        content: "gap-1 p-0.5",
        itemGroupLabel: "py-1.5 px-2",
        item: "text-sm leading-5 h-9 px-2",
        itemIndicator: "[&_svg]:size-4",
        empty: "text-sm leading-5",
      },
      md: {
        label: "text-sm leading-5",
        trigger: "right-3",
        content: "gap-1 p-1",
        itemGroupLabel: "py-1.5 px-2",
        item: "text-md leading-6 h-10 px-2",
        itemIndicator: "[&_svg]:size-4",
        empty: "text-md leading-6",
      },
      lg: {
        label: "text-sm leading-5",
        trigger: "right-3.5",
        content: "gap-1 p-1.5",
        itemGroupLabel: "py-1.5 px-2",
        item: "text-md leading-6 h-11 px-2",
        itemIndicator: "[&_svg]:size-5",
        empty: "text-md leading-6",
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot; the input and the trigger add Hylē's Input and IconButton. */
export function comboboxClasses({ size = "md" }: { size?: ComboboxSize | undefined } = {}) {
  const s = comboboxVariants({ size });
  return {
    root: s.root(),
    label: s.label(),
    control: s.control(),
    input: inputVariants({ size }),
    trigger: iconButtonVariants({ variant: "link", size: "xs", class: s.trigger() }),
    clearTrigger: s.clearTrigger(),
    positioner: s.positioner(),
    content: s.content(),
    list: s.list(),
    itemGroup: s.itemGroup(),
    itemGroupLabel: s.itemGroupLabel(),
    item: s.item(),
    itemIndicator: s.itemIndicator(),
    empty: s.empty(),
  };
}
