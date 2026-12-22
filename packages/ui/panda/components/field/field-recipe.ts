/**
 * Field styles. Label and textarea are Park UI's `formLabel` and `textarea` recipes (Park UI,
 * MIT). Park has no field recipe: root, helper text, error text, required indicator and the
 * invalid control are derived from its tokens.
 */
import { css, cva, type RecipeVariantProps } from "../../styled-system/css";
import type { SystemStyleObject } from "../../styled-system/types";

import type { FormLabelSize, TextareaSize } from "../../../shared/spec/field.spec";
import { inputRecipe, type InputRecipeProps } from "../input/input-recipe";

export type { FormLabelSize, TextareaSize };

export const formLabelRecipe = cva({
  base: { color: "fg.default", fontWeight: "medium" },
  variants: {
    size: {
      sm: { fontSize: "sm", lineHeight: "1.25rem" },
      md: { fontSize: "sm", lineHeight: "1.25rem" },
      lg: { fontSize: "sm", lineHeight: "1.25rem" },
      xl: { fontSize: "md", lineHeight: "1.5rem" },
    } satisfies Record<FormLabelSize, SystemStyleObject>,
  },
  defaultVariants: { size: "md" },
});

export const textareaRecipe = cva({
  base: {
    colorPalette: "accent",
    appearance: "none",
    background: "none",
    borderRadius: "l2",
    borderColor: "border.default",
    borderWidth: "1px",
    minWidth: "0",
    outline: "0",
    position: "relative",
    width: "full",
    transitionDuration: "normal",
    transitionProperty: "border-color, box-shadow",
    _disabled: { opacity: 0.4, cursor: "not-allowed" },
    // Input's ring, written out: Panda does not extract styles imported from another file.
    _focus: {
      boxShadow: "0 0 0 1px var(--colors-color-palette-default)",
      borderColor: "colorPalette.default",
    },
  },
  variants: {
    size: {
      sm: { padding: "2.5", fontSize: "sm" },
      md: { padding: "3", fontSize: "md" },
      lg: { padding: "3.5", fontSize: "md" },
      xl: { padding: "4", fontSize: "md" },
    } satisfies Record<TextareaSize, SystemStyleObject>,
  },
  defaultVariants: { size: "md" },
});

export type FormLabelRecipeProps = NonNullable<RecipeVariantProps<typeof formLabelRecipe>>;
export type TextareaRecipeProps = NonNullable<RecipeVariantProps<typeof textareaRecipe>>;

/** Not `_invalid`: that also matches `:invalid`, so an empty required input would start red. */
const invalidStyle = css.raw({
  "&[data-invalid]": { colorPalette: "red", borderColor: "colorPalette.default" },
});

export const fieldClasses = {
  root: css({ display: "flex", flexDirection: "column", gap: "1.5", width: "full" }),
  label: (props: FormLabelRecipeProps = {}) => css(formLabelRecipe.raw(props)),
  input: (props: InputRecipeProps = {}) => css(inputRecipe.raw(props), invalidStyle),
  textarea: (props: TextareaRecipeProps = {}) => css(textareaRecipe.raw(props), invalidStyle),
  helperText: css({ color: "fg.muted", fontSize: "sm", lineHeight: "1.25rem" }),
  errorText: css({ color: "red.text", fontSize: "sm", lineHeight: "1.25rem" }),
  requiredIndicator: css({ color: "red.text", marginInlineStart: "0.5" }),
};
