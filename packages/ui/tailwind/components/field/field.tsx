"use client";

/**
 * Form field on Ark UI's `Field`: it links label, control, helper and error text (ids, aria)
 * and passes `disabled`, `invalid`, `readOnly` and `required` down from the root.
 */
import { Field as Ark } from "@ark-ui/react/field";
import type { ComponentProps } from "react";
import { cn as cx } from "tailwind-variants";

import type { FormLabelSize, TextareaSize } from "../../../shared/spec/field.spec";
import type { InputSize } from "../../../shared/spec/input.spec";
import { fieldClasses as classes } from "./field-variants";

export { useFieldContext } from "@ark-ui/react/field";

export type FieldProps = ComponentProps<typeof Ark.Root>;

export function Field({ className, ...props }: FieldProps) {
  return <Ark.Root className={cx(classes.root, className)} {...props} />;
}

export type FieldLabelProps = ComponentProps<typeof Ark.Label> & {
  size?: FormLabelSize | undefined;
};

export function FieldLabel({ size, className, ...props }: FieldLabelProps) {
  return <Ark.Label className={cx(classes.label({ size }), className)} {...props} />;
}

export type FieldInputProps = Omit<ComponentProps<typeof Ark.Input>, "size"> & {
  size?: InputSize | undefined;
};

export function FieldInput({ size, className, ...props }: FieldInputProps) {
  return <Ark.Input className={cx(classes.input({ size }), className)} {...props} />;
}

export type FieldTextareaProps = ComponentProps<typeof Ark.Textarea> & {
  size?: TextareaSize | undefined;
};

export function FieldTextarea({ size, className, ...props }: FieldTextareaProps) {
  return <Ark.Textarea className={cx(classes.textarea({ size }), className)} {...props} />;
}

export function FieldHelperText({ className, ...props }: ComponentProps<typeof Ark.HelperText>) {
  return <Ark.HelperText className={cx(classes.helperText, className)} {...props} />;
}

/** Rendered only while the field is `invalid`. */
export function FieldErrorText({ className, ...props }: ComponentProps<typeof Ark.ErrorText>) {
  return <Ark.ErrorText className={cx(classes.errorText, className)} {...props} />;
}

/** Rendered only while the field is `required`; `*` by default. */
export function FieldRequiredIndicator({
  className,
  ...props
}: ComponentProps<typeof Ark.RequiredIndicator>) {
  return <Ark.RequiredIndicator className={cx(classes.requiredIndicator, className)} {...props} />;
}
