import type { ComponentProps } from "react";

import type { TextareaSize } from "../../../shared/spec/field.spec";
import { css, cx } from "../../styled-system/css";
import { textareaRecipe } from "../field/field-recipe";

export type TextareaProps = ComponentProps<"textarea"> & { size?: TextareaSize | undefined };

/** Park UI's textarea on a native element. With label and messages, use `FieldTextarea`. */
export function Textarea({ size, className, ...props }: TextareaProps) {
  return <textarea className={cx(css(textareaRecipe.raw({ size })), className)} {...props} />;
}
