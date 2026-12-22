/**
 * Field styles. Label and textarea are Park UI's `formLabel` and `textarea` recipes (Park UI,
 * MIT). Park has no field recipe: root, helper text, error text, required indicator and the
 * invalid control are derived from its tokens.
 */
import type { FormLabelSize, TextareaSize } from "../../../shared/spec/field.spec";
import { inputVariants, type InputVariantsProps } from "../input/input-variants";
import { tv, type VariantProps } from "../utils/tv";

export type { FormLabelSize, TextareaSize };

export const formLabelVariants = tv({
  base: "text-fg-default font-medium",
  variants: {
    size: {
      sm: "text-sm leading-5",
      md: "text-sm leading-5",
      lg: "text-sm leading-5",
      xl: "text-md leading-6",
    } satisfies Record<FormLabelSize, string>,
  },
  defaultVariants: { size: "md" },
});

export const textareaVariants = tv({
  base: [
    "palette-accent appearance-none bg-transparent bg-none rounded-l2 border border-border-default",
    "min-w-0 [outline:0] relative w-full",
    "[transition-property:border-color,box-shadow] duration-(--durations-normal)",
    "disabled:opacity-40 disabled:cursor-not-allowed",
    "focus:[box-shadow:0_0_0_1px_var(--colors-color-palette-default)] focus:border-palette-default",
  ],
  variants: {
    size: {
      sm: "p-2.5 text-sm",
      md: "p-3 text-md",
      lg: "p-3.5 text-md",
      xl: "p-4 text-md",
    } satisfies Record<TextareaSize, string>,
  },
  defaultVariants: { size: "md" },
});

export type FormLabelVariantsProps = VariantProps<typeof formLabelVariants>;
export type TextareaVariantsProps = VariantProps<typeof textareaVariants>;

/** `data-invalid`, not `:invalid`: an empty required input would start red. */
const invalid = "data-invalid:palette-red data-invalid:border-palette-default";

export const fieldClasses = {
  root: "flex flex-col gap-1.5 w-full",
  label: (props: FormLabelVariantsProps = {}) => formLabelVariants(props),
  input: (props: InputVariantsProps = {}) => inputVariants({ ...props, class: invalid }),
  textarea: (props: TextareaVariantsProps = {}) => textareaVariants({ ...props, class: invalid }),
  helperText: "text-fg-muted text-sm leading-5",
  errorText: "text-red-text text-sm leading-5",
  requiredIndicator: "text-red-text ms-0.5",
};
