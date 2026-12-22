"use client";

/**
 * Group of fields on Ark UI's `Fieldset`: it links legend, helper and error text to a native
 * `<fieldset>`. `disabled` reaches every `Field` and native control inside.
 */
import { Fieldset as Ark } from "@ark-ui/react/fieldset";
import type { ComponentProps } from "react";

import { cn as cx } from "tailwind-variants";
import { fieldsetClasses as classes } from "./fieldset-variants";

export { useFieldsetContext } from "@ark-ui/react/fieldset";

export type FieldsetProps = ComponentProps<typeof Ark.Root>;

export function Fieldset({ className, ...props }: FieldsetProps) {
  return <Ark.Root className={cx(classes.root, className)} {...props} />;
}

/** Names the group. Put it first. */
export function FieldsetLegend({ className, ...props }: ComponentProps<typeof Ark.Legend>) {
  return <Ark.Legend className={cx(classes.legend, className)} {...props} />;
}

export function FieldsetHelperText({ className, ...props }: ComponentProps<typeof Ark.HelperText>) {
  return <Ark.HelperText className={cx(classes.helperText, className)} {...props} />;
}

/** Rendered only while the fieldset is `invalid`. */
export function FieldsetErrorText({ className, ...props }: ComponentProps<typeof Ark.ErrorText>) {
  return <Ark.ErrorText className={cx(classes.errorText, className)} {...props} />;
}
