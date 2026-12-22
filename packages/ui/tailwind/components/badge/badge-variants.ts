/** Park UI's `badge` recipe (Park UI, MIT) as tailwind-variants. Palette: accent (used by solid). */
import type { BadgeSize, BadgeVariant } from "../../../shared/spec/badge.spec";
import { tv, type VariantProps } from "../utils/tv";

export type { BadgeSize, BadgeVariant };

export const badgeVariants = tv({
  base: "palette-accent inline-flex items-center rounded-full font-medium select-none whitespace-nowrap",
  variants: {
    variant: {
      solid: "bg-palette-default text-palette-fg",
      subtle: "bg-bg-subtle border border-border-subtle text-fg-default [&_svg]:text-fg-muted",
      outline: "border-2 border-border-default",
    } satisfies Record<BadgeVariant, string>,
    size: {
      sm: "text-xs leading-4.5 px-2 h-5 gap-1 [&_svg]:size-3",
      md: "text-xs leading-4.5 px-2.5 h-6 gap-1.5 [&_svg]:size-4",
      lg: "text-sm leading-5 px-3 h-7 gap-1.5 [&_svg]:size-4",
    } satisfies Record<BadgeSize, string>,
  },
  defaultVariants: { variant: "subtle", size: "md" },
});

export type BadgeVariantsProps = VariantProps<typeof badgeVariants>;
