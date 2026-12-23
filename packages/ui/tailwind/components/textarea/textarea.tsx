import type { ComponentProps } from "react";

import type { TextareaSize } from "../../../shared/spec/field.spec";
import { cn as cx } from "tailwind-variants";
import { textareaVariants } from "../field/field-variants";

export type TextareaProps = ComponentProps<"textarea"> & { size?: TextareaSize | undefined };

/** Park UI's textarea on a native element. With label and messages, use `FieldTextarea`. */
export function Textarea({ size, className, ...props }: TextareaProps) {
  return <textarea className={cx(textareaVariants({ size }), className)} {...props} />;
}
