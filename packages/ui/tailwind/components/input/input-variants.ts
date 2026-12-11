/** Park UI's `input` recipe (Park UI, MIT) as tailwind-variants. Palette: accent. */
import type { InputSize } from "../../../shared/spec/input.spec";
import { tv, type VariantProps } from "../utils/tv";

export type { InputSize };

export const inputVariants = tv({
  base: [
    "palette-accent appearance-none bg-transparent bg-none rounded-l2 border border-border-default",
    "text-fg-default [outline:0] relative w-full",
    "transition-[box-shadow,border-color] duration-(--durations-normal) ease-default",
    "disabled:opacity-40 disabled:cursor-not-allowed",
    "focus:[box-shadow:0_0_0_1px_var(--colors-color-palette-default)] focus:border-palette-default",
  ],
  variants: {
    size: {
      "2xs": "px-1.5 h-7 min-w-7 text-xs",
      xs: "px-2 h-8 min-w-8 text-xs",
      sm: "px-2.5 h-9 min-w-9 text-sm",
      md: "px-3 h-10 min-w-10 text-md",
      lg: "px-3.5 h-11 min-w-11 text-md",
      xl: "px-4 h-12 min-w-12 text-lg",
      "2xl": "px-2 h-16 min-w-16 text-3xl leading-[2.375rem]",
    } satisfies Record<InputSize, string>,
  },
  defaultVariants: { size: "md" },
});

export type InputVariantsProps = VariantProps<typeof inputVariants>;
