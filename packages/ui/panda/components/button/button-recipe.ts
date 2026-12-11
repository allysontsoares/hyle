/**
 * Park UI's `button` and `iconButton` recipes (Park UI, MIT) as Panda atomic recipes.
 * Each variant carries its own palette: solid → accent; outline, ghost, subtle → gray.
 */
import { css, cva, type RecipeVariantProps } from "../../styled-system/css";
import type { SystemStyleObject } from "../../styled-system/types";

import type { ColorPalette } from "../../../shared/spec/common";
import type { ButtonSize, ButtonVariant } from "../../../shared/spec/button.spec";

export type { ButtonSize, ButtonVariant };

const base: SystemStyleObject = {
  appearance: "none",
  alignItems: "center",
  borderRadius: "l2",
  cursor: "pointer",
  display: "inline-flex",
  fontWeight: "semibold",
  justifyContent: "center",
  minWidth: "0",
  outline: "none",
  transitionDuration: "normal",
  transitionProperty: "background, border-color, color, box-shadow, scale",
  transitionTimingFunction: "default",
  userSelect: "none",
  verticalAlign: "middle",
  whiteSpace: "nowrap",
  _hidden: { display: "none" },
  // Hylē addition (not in Park): shrink while pressed — mouse, touch or keyboard (Kenos' data-pressed).
  "&:is(:active, [data-pressed]):not(:disabled, [data-disabled], [aria-disabled=true])": {
    scale: "0.95",
  },
};

const focusRing: SystemStyleObject = {
  _focusVisible: {
    outline: "2px solid",
    outlineOffset: "2px",
    outlineColor: "colorPalette.default",
  },
};

const variant = {
  solid: {
    colorPalette: "accent",
    background: "colorPalette.default",
    color: "colorPalette.fg",
    ...focusRing,
    _hover: { background: "colorPalette.emphasized" },
    _disabled: {
      color: "fg.disabled",
      background: "bg.disabled",
      cursor: "not-allowed",
      _hover: { color: "fg.disabled", background: "bg.disabled" },
    },
  },
  outline: {
    colorPalette: "gray",
    borderWidth: "1px",
    borderColor: "colorPalette.a8",
    color: "colorPalette.text",
    ...focusRing,
    _hover: { background: "colorPalette.a2" },
    _selected: {
      background: "accent.default",
      color: "accent.fg",
      borderColor: "accent.default",
      _hover: { background: "accent.emphasized", borderColor: "accent.emphasized" },
    },
    _disabled: {
      color: "fg.disabled",
      cursor: "not-allowed",
      borderColor: "border.disabled",
      _hover: { background: "transparent", color: "fg.disabled", borderColor: "border.disabled" },
    },
  },
  ghost: {
    colorPalette: "gray",
    color: "colorPalette.text",
    ...focusRing,
    _hover: { background: "colorPalette.a3" },
    _selected: { background: "colorPalette.a3" },
    _disabled: {
      color: "fg.disabled",
      cursor: "not-allowed",
      _hover: { background: "transparent", color: "fg.disabled" },
    },
  },
  link: {
    verticalAlign: "baseline",
    _disabled: {
      color: "border.disabled",
      cursor: "not-allowed",
      _hover: { color: "border.disabled" },
    },
  },
  subtle: {
    colorPalette: "gray",
    background: "colorPalette.a3",
    color: "colorPalette.text",
    ...focusRing,
    _hover: { background: "colorPalette.a4" },
    _disabled: {
      background: "bg.disabled",
      color: "fg.disabled",
      cursor: "not-allowed",
      _hover: { background: "bg.disabled", color: "fg.disabled" },
    },
  },
} satisfies Record<ButtonVariant, SystemStyleObject>;

function size(
  box: string,
  fontSize: string,
  lineHeight: string,
  paddingInline: string,
  gap: string,
  icon: string,
  iconFontSize?: string,
): SystemStyleObject {
  return {
    height: box,
    minWidth: box,
    fontSize,
    lineHeight,
    paddingInline,
    gap,
    "& svg": { width: icon, height: icon, ...(iconFontSize && { fontSize: iconFontSize }) },
  };
}

const buttonSizes = {
  xs: size("8", "xs", "1.125rem", "3", "2", "4", "md"),
  sm: size("9", "sm", "1.25rem", "3.5", "2", "4"),
  md: size("10", "sm", "1.25rem", "4", "2", "5"),
  lg: size("11", "md", "1.5rem", "4.5", "2", "5"),
  xl: size("12", "md", "1.5rem", "5", "2.5", "5"),
  "2xl": size("16", "lg", "1.75rem", "7", "3", "6"),
} satisfies Record<ButtonSize, SystemStyleObject>;

/** Icon buttons are square: Park's sizes without inline padding. */
const iconButtonSizes = Object.fromEntries(
  Object.entries(buttonSizes).map(([key, style]) => [key, { ...style, paddingInline: "0" }]),
) as Record<ButtonSize, SystemStyleObject>;

/** Link buttons drop the size box. A compound variant, so it lands after the size styles. */
const compoundVariants = [
  {
    variant: "link" as const,
    css: { height: "auto !important", paddingInline: "0 !important", minWidth: "0 !important" },
  },
];

export const buttonRecipe = cva({
  base,
  variants: { variant, size: buttonSizes },
  compoundVariants,
  defaultVariants: { variant: "solid", size: "md" },
});

export const iconButtonRecipe = cva({
  base,
  variants: { variant, size: iconButtonSizes },
  compoundVariants,
  defaultVariants: { variant: "solid", size: "md" },
});

export type ButtonRecipeProps = NonNullable<RecipeVariantProps<typeof buttonRecipe>>;

/** Class names for a button; `colorPalette` overrides the variant's palette. */
export function buttonClassName(
  props: ButtonRecipeProps & { colorPalette?: ColorPalette | undefined },
  recipe: typeof buttonRecipe | typeof iconButtonRecipe = buttonRecipe,
): string {
  const { colorPalette, ...variants } = props;
  return css(recipe.raw(variants), colorPalette ? { colorPalette } : {});
}
