import { forwardRef, type ComponentPropsWithoutRef } from "react";

import type { InputSpecProps } from "../../../shared/spec/input.spec";
import { inputVariants } from "./input-variants";

export type InputProps = Omit<ComponentPropsWithoutRef<"input">, "size"> & InputSpecProps;

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size, className, ...props },
  ref,
) {
  return <input ref={ref} className={inputVariants({ size, class: className })} {...props} />;
});
