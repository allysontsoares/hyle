/**
 * Park UI's `button` and `iconButton` recipes (Park UI, MIT) as tailwind-variants.
 * Each variant carries its own palette: solid → accent; outline, ghost, subtle → gray.
 */
import type { ButtonSize, ButtonVariant } from "../../../shared/spec/button.spec";
import { tv, type VariantProps } from "../utils/tv";

export type { ButtonSize, ButtonVariant };

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-palette-default";

const variant = {
  solid: [
    "palette-accent bg-palette-default text-palette-fg hover:bg-palette-emphasized",
    focusRing,
    "disabled:text-fg-disabled disabled:bg-bg-disabled disabled:cursor-not-allowed",
    "disabled:hover:text-fg-disabled disabled:hover:bg-bg-disabled",
  ],
  outline: [
    "palette-gray border border-palette-a8 text-palette-text hover:bg-palette-a2",
    focusRing,
    "selected:bg-accent-default selected:text-accent-fg selected:border-accent-default",
    "selected:hover:bg-accent-emphasized selected:hover:border-accent-emphasized",
    "disabled:text-fg-disabled disabled:cursor-not-allowed disabled:border-border-disabled",
    "disabled:hover:bg-transparent disabled:hover:text-fg-disabled disabled:hover:border-border-disabled",
  ],
  ghost: [
    "palette-gray text-palette-text hover:bg-palette-a3 selected:bg-palette-a3",
    focusRing,
    "disabled:text-fg-disabled disabled:cursor-not-allowed",
    "disabled:hover:bg-transparent disabled:hover:text-fg-disabled",
  ],
  link: [
    "align-baseline h-auto! px-0! min-w-0!",
    "disabled:text-border-disabled disabled:cursor-not-allowed disabled:hover:text-border-disabled",
  ],
  subtle: [
    "palette-gray bg-palette-a3 text-palette-text hover:bg-palette-a4",
    focusRing,
    "disabled:bg-bg-disabled disabled:text-fg-disabled disabled:cursor-not-allowed",
    "disabled:hover:bg-bg-disabled disabled:hover:text-fg-disabled",
  ],
} satisfies Record<ButtonVariant, string[]>;

const base = [
  "appearance-none inline-flex items-center justify-center align-middle",
  "rounded-l2 cursor-pointer min-w-0 outline-none select-none whitespace-nowrap font-semibold",
  "transition-[background,border-color,color,box-shadow,scale] duration-(--durations-normal) ease-default",
  "hidden:hidden",
  // Hylē addition (not in Park): shrink while pressed — mouse, touch or keyboard (Kenos' data-pressed).
  "[&:is(:active,[data-pressed]):not(:disabled,[data-disabled],[aria-disabled=true])]:scale-95",
];

/** Height = min-width, font size, line height, gap and icon size; inline padding apart. */
const box = {
  xs: "h-8 min-w-8 text-xs leading-4.5 gap-2 [&_svg]:size-4 [&_svg]:text-md",
  sm: "h-9 min-w-9 text-sm leading-5 gap-2 [&_svg]:size-4",
  md: "h-10 min-w-10 text-sm leading-5 gap-2 [&_svg]:size-5",
  lg: "h-11 min-w-11 text-md leading-6 gap-2 [&_svg]:size-5",
  xl: "h-12 min-w-12 text-md leading-6 gap-2.5 [&_svg]:size-5",
  "2xl": "h-16 min-w-16 text-lg leading-7 gap-3 [&_svg]:size-6",
} satisfies Record<ButtonSize, string>;

const padding = { xs: "px-3", sm: "px-3.5", md: "px-4", lg: "px-4.5", xl: "px-5", "2xl": "px-7" };

export const buttonVariants = tv({
  base,
  variants: {
    variant,
    size: Object.fromEntries(
      Object.entries(box).map(([key, value]) => [key, `${value} ${padding[key as ButtonSize]}`]),
    ) as Record<ButtonSize, string>,
  },
  defaultVariants: { variant: "solid", size: "md" },
});

/** Icon buttons are square: Park's sizes without inline padding. */
export const iconButtonVariants = tv({
  base,
  variants: {
    variant,
    size: Object.fromEntries(
      Object.entries(box).map(([key, value]) => [key, `${value} px-0`]),
    ) as Record<ButtonSize, string>,
  },
  defaultVariants: { variant: "solid", size: "md" },
});

export type ButtonVariantsProps = VariantProps<typeof buttonVariants>;
