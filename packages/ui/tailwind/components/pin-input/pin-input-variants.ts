/**
 * Park UI's `pinInput` slot recipe (Park UI, MIT) as tailwind-variants slots, on the input's
 * recipe.
 */
import type { PinInputSize } from "../../../shared/spec/pin-input.spec";
import { inputVariants } from "../input/input-variants";
import { tv } from "../utils/tv";

export type { PinInputSize };

export const pinInputVariants = tv({
  slots: {
    root: "flex flex-col gap-1.5",
    label: "text-fg-default font-medium",
    control: "flex gap-2",
    input: [
      "px-0 text-center",
      // Not in Park: invalid look.
      "data-invalid:palette-red data-invalid:border-palette-default",
    ],
  },
  variants: {
    size: {
      xs: { label: "text-sm leading-5", input: "w-8" },
      sm: { label: "text-sm leading-5", input: "w-9" },
      md: { label: "text-sm leading-5", input: "w-10" },
      lg: { label: "text-sm leading-5", input: "w-11" },
      xl: { label: "text-md leading-6", input: "w-12" },
      "2xl": { label: "text-md leading-6", input: "w-16" },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function pinInputClasses(props: { size?: PinInputSize | undefined } = {}) {
  const s = pinInputVariants(props);
  return {
    root: s.root(),
    label: s.label(),
    control: s.control(),
    input: inputVariants({ size: props.size, class: s.input() }),
  };
}
