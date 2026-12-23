/** Park UI's `segmentGroup` slot recipe (Park UI, MIT) as tailwind-variants slots. */
import type { SegmentGroupSize } from "../../../shared/spec/segment-group.spec";
import { tv } from "../utils/tv";

export type { SegmentGroupSize };

export const segmentGroupVariants = tv({
  slots: {
    root: [
      "palette-accent items-start",
      // Park leaves the color to the page, which may have it as the text's.
      "border-border-subtle flex",
      "data-[orientation=horizontal]:border-b data-[orientation=horizontal]:flex-row",
      "data-[orientation=horizontal]:gap-4",
      "data-[orientation=vertical]:border-l data-[orientation=vertical]:flex-col",
      "data-[orientation=vertical]:gap-1",
    ],
    item: [
      "text-fg-muted cursor-pointer font-medium duration-(--durations-normal) ease-default",
      "[transition-property:color]",
      "data-[orientation=horizontal]:pb-3 data-[orientation=horizontal]:px-1",
      "data-[orientation=vertical]:py-1.5 data-[orientation=vertical]:px-3",
      "hover:text-fg-default",
      "checked:text-fg-default checked:font-semibold",
      "checked:hover:text-fg-default",
      "disabled:text-fg-disabled disabled:cursor-not-allowed",
      "disabled:hover:text-fg-disabled",
      // Not in Park: a focus ring.
      "focus-visible:[outline:2px_solid]",
      "focus-visible:[outline-color:var(--colors-border-outline)]",
      "focus-visible:[outline-offset:2px] focus-visible:rounded-l1",
    ],
    indicator: [
      "border-palette-default",
      "data-[orientation=horizontal]:border-b-2 data-[orientation=horizontal]:bottom-0",
      "data-[orientation=horizontal]:[transform:translateY(1px)]",
      "data-[orientation=horizontal]:w-[var(--width)]",
      "data-[orientation=vertical]:border-l-2 data-[orientation=vertical]:h-[var(--height)]",
      "data-[orientation=vertical]:[transform:translateX(-1px)]",
    ],
  },
  variants: { size: { sm: { item: "text-sm leading-5" }, md: { item: "text-md leading-6" } } },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function segmentGroupClasses(props: { size?: SegmentGroupSize | undefined } = {}) {
  const s = segmentGroupVariants(props);
  return { root: s.root(), item: s.item(), indicator: s.indicator() };
}
