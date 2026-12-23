/** Park UI's `slider` slot recipe (Park UI, MIT) as tailwind-variants slots. */
import type { SliderSize } from "../../../shared/spec/slider.spec";
import { tv } from "../utils/tv";

export type { SliderSize };

export const sliderVariants = tv({
  slots: {
    root: "palette-accent flex flex-col gap-1 w-full",
    header: [
      // Not in Park: the label and the value, side by side.
      "text-fg-default flex justify-between",
    ],
    label: "text-fg-default font-medium",
    control: [
      "items-center cursor-pointer flex relative",
      // Not in Park: disabled look.
      "disabled:cursor-not-allowed disabled:opacity-40",
    ],
    track: "bg-bg-emphasized rounded-full flex-1 overflow-hidden",
    range: "bg-palette-default",
    thumb: [
      "bg-bg-default border-palette-default rounded-full border-2",
      "[box-shadow:var(--shadows-sm)] outline-none z-1",
      // Not in Park: a focus ring.
      "focus-visible:[outline:2px_solid]",
      "focus-visible:[outline-color:var(--colors-border-outline)]",
      "focus-visible:[outline-offset:2px]",
    ],
    markerGroup: "-mt-1",
    marker: [
      "[--before-background:white] text-fg-muted",
      "dark:[--before-background:var(--colors-color-palette-fg)]",
      "before:bg-white before:rounded-full before:content-[''] before:block before:left-[50%]",
      "before:relative before:[transform:translateX(-50%)]",
      "[&[data-state=under-value]::before]:[background:var(--before-background)]",
    ],
  },
  variants: {
    size: {
      sm: {
        label: "text-sm leading-5",
        control: "h-4",
        track: "h-1.5",
        range: "h-1.5",
        thumb: "size-4",
        marker: ["text-sm leading-5", "before:size-1 before:-top-2.5"],
      },
      md: {
        label: "text-sm leading-5",
        control: "h-5",
        track: "h-2",
        range: "h-2",
        thumb: "size-5",
        marker: ["text-sm leading-5", "before:size-1 before:-top-3"],
      },
      lg: {
        label: "text-md leading-6",
        control: "h-6",
        track: "h-2.5",
        range: "h-2.5",
        thumb: "size-6",
        marker: ["text-md leading-6", "before:size-1.5 before:top-[-15px]"],
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function sliderClasses(props: { size?: SliderSize | undefined } = {}) {
  const s = sliderVariants(props);
  return {
    root: s.root(),
    header: s.header(),
    label: s.label(),
    control: s.control(),
    track: s.track(),
    range: s.range(),
    thumb: s.thumb(),
    markerGroup: s.markerGroup(),
    marker: s.marker(),
  };
}
