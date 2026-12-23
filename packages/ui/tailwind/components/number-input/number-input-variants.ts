/** Park UI's `numberInput` slot recipe (Park UI, MIT) as tailwind-variants slots. */
import type { NumberInputSize } from "../../../shared/spec/number-input.spec";
import { tv } from "../utils/tv";

export type { NumberInputSize };

export const numberInputVariants = tv({
  slots: {
    root: "palette-accent flex flex-col gap-1.5",
    label: "text-fg-default font-medium",
    control: [
      "border-border-default rounded-l2 border grid [grid-template-columns:1fr_32px]",
      "[grid-template-rows:1fr_1fr] overflow-hidden duration-(--durations-normal) ease-default",
      "[transition-property:border-color,box-shadow]",
      "[&>:not([hidden])~:not([hidden])]:border-s [&>:not([hidden])~:not([hidden])]:border-e-0",
      "[&:focus-within]:border-palette-default",
      "[&:focus-within]:[box-shadow:0_0_0_1px_var(--colors-color-palette-default)]",
      // Not in Park: disabled and invalid looks.
      "disabled:cursor-not-allowed disabled:opacity-40",
      "data-invalid:palette-red data-invalid:border-palette-default",
    ],
    input: [
      "bg-transparent text-fg-default [grid-row:span_2_/_span_2] outline-none w-full",
      "disabled:cursor-not-allowed",
    ],
    incrementTrigger: [
      "items-center border-border-default text-fg-muted cursor-pointer inline-flex",
      "justify-center duration-(--durations-normal) ease-default",
      "[transition-property:background,border-color,color,box-shadow]",
      "[&_svg]:size-4",
      "hover:bg-gray-a2 hover:text-fg-default",
      "disabled:text-fg-disabled disabled:cursor-not-allowed",
      "disabled:hover:bg-transparent disabled:hover:text-fg-disabled",
    ],
    decrementTrigger: [
      "items-center border-border-default text-fg-muted cursor-pointer inline-flex",
      "justify-center duration-(--durations-normal) ease-default",
      "[transition-property:background,border-color,color,box-shadow]",
      "[&_svg]:size-4",
      "hover:bg-gray-a2 hover:text-fg-default",
      "disabled:text-fg-disabled disabled:cursor-not-allowed",
      "disabled:hover:bg-transparent disabled:hover:text-fg-disabled",
      "border-t",
    ],
  },
  variants: {
    size: {
      md: { label: "text-sm leading-5", control: "text-md h-10 min-w-10 ps-3" },
      lg: { label: "text-sm leading-5", control: "text-md h-11 min-w-11 ps-3.5" },
      xl: { label: "text-md leading-6", control: "text-lg h-12 min-w-12 ps-4" },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function numberInputClasses(props: { size?: NumberInputSize | undefined } = {}) {
  const s = numberInputVariants(props);
  return {
    root: s.root(),
    label: s.label(),
    control: s.control(),
    input: s.input(),
    incrementTrigger: s.incrementTrigger(),
    decrementTrigger: s.decrementTrigger(),
  };
}
