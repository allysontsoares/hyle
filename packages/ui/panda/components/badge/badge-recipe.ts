/** Park UI's `badge` recipe (Park UI, MIT) as a Panda atomic recipe. Palette: accent (used by solid). */
import { css, cva, type RecipeVariantProps } from "../../styled-system/css";
import type { SystemStyleObject } from "../../styled-system/types";

import type { BadgeSize, BadgeVariant } from "../../../shared/spec/badge.spec";
import type { ColorPalette } from "../../../shared/spec/common";

export type { BadgeSize, BadgeVariant };

export const badgeRecipe = cva({
  base: {
    colorPalette: "accent",
    alignItems: "center",
    borderRadius: "full",
    display: "inline-flex",
    fontWeight: "medium",
    userSelect: "none",
    whiteSpace: "nowrap",
  },
  variants: {
    variant: {
      solid: { background: "colorPalette.default", color: "colorPalette.fg" },
      subtle: {
        background: "bg.subtle",
        borderColor: "border.subtle",
        borderWidth: "1px",
        color: "fg.default",
        "& svg": { color: "fg.muted" },
      },
      outline: { borderColor: "border.default", borderWidth: "2px" },
    } satisfies Record<BadgeVariant, SystemStyleObject>,
    size: {
      sm: {
        fontSize: "xs",
        lineHeight: "1.125rem",
        paddingInline: "2",
        height: "5",
        gap: "1",
        "& svg": { width: "3", height: "3" },
      },
      md: {
        fontSize: "xs",
        lineHeight: "1.125rem",
        paddingInline: "2.5",
        height: "6",
        gap: "1.5",
        "& svg": { width: "4", height: "4" },
      },
      lg: {
        fontSize: "sm",
        lineHeight: "1.25rem",
        paddingInline: "3",
        height: "7",
        gap: "1.5",
        "& svg": { width: "4", height: "4" },
      },
    } satisfies Record<BadgeSize, SystemStyleObject>,
  },
  defaultVariants: { variant: "subtle", size: "md" },
});

export type BadgeRecipeProps = NonNullable<RecipeVariantProps<typeof badgeRecipe>>;

/** Class names for a badge; `colorPalette` overrides the accent palette. */
export function badgeClassName(
  props: BadgeRecipeProps & { colorPalette?: ColorPalette | undefined } = {},
): string {
  const { colorPalette, ...variants } = props;
  return css(badgeRecipe.raw(variants), colorPalette ? { colorPalette } : {});
}
