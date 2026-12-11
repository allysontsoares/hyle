import { forwardRef, type ComponentPropsWithoutRef } from "react";

import type { InputSpecProps } from "../../../shared/spec/input.spec";
import { cx } from "../../styled-system/css";
import { inputClassName } from "./input-recipe";

export type InputProps = Omit<ComponentPropsWithoutRef<"input">, "size"> & InputSpecProps;

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size, className, ...props },
  ref,
) {
  return <input ref={ref} className={cx(inputClassName({ size }), className)} {...props} />;
});
