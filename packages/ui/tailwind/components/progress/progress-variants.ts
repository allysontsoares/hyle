/** Park UI's `progress` slot recipe (Park UI, MIT) as tailwind-variants slots. */
import type { ProgressSize } from "../../../shared/spec/progress.spec";
import { tv } from "../utils/tv";

export type { ProgressSize };

export const progressVariants = tv({
  slots: {
    root: "palette-accent items-center flex flex-col gap-1.5 w-full",
    label: "text-fg-default text-sm leading-5 font-medium",
    track: "bg-bg-emphasized rounded-l2 overflow-hidden w-[100%]",
    range: [
      "bg-palette-default h-[100%] duration-[0.2s] [transition-property:width]",
      "ease-[ease-in-out]",
      // Not in Park: no value yet.
      "data-[state=indeterminate]:animate-skeleton-pulse data-[state=indeterminate]:w-[100%]",
    ],
    circle: "",
    circleTrack: "stroke-bg-emphasized",
    circleRange: [
      "stroke-palette-default duration-[0.6s] [transition-property:stroke-dasharray,stroke]",
      "data-[state=indeterminate]:animate-skeleton-pulse",
    ],
    valueText: "text-sm leading-5",
  },
  variants: {
    size: {
      sm: { track: "h-1.5", circle: "[--size:36px] [--thickness:4px]" },
      md: { track: "h-2", circle: "[--size:40px] [--thickness:4px]" },
      lg: { track: "h-2.5", circle: "[--size:44px] [--thickness:4px]" },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function progressClasses(props: { size?: ProgressSize | undefined } = {}) {
  const s = progressVariants(props);
  return {
    root: s.root(),
    label: s.label(),
    track: s.track(),
    range: s.range(),
    circle: s.circle(),
    circleTrack: s.circleTrack(),
    circleRange: s.circleRange(),
    valueText: s.valueText(),
  };
}
