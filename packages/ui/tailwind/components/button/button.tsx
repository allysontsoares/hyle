"use client";

import {
  Button as KenosButton,
  type ButtonProps as KenosButtonProps,
} from "@kenos-ui/react-button";
import { forwardRef } from "react";

import type { ButtonSpecProps } from "../../../shared/spec/button.spec";
import { buttonVariants, iconButtonVariants } from "./button-variants";

export type ButtonProps = Omit<KenosButtonProps, "isDisabled" | "disabled"> & ButtonSpecProps;

function createButton(name: string, variants: typeof buttonVariants | typeof iconButtonVariants) {
  const Component = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
    { variant, size, colorPalette, disabled, className, ...props },
    ref,
  ) {
    return (
      <KenosButton
        ref={ref}
        isDisabled={disabled ?? false}
        className={variants({
          variant,
          size,
          class: [colorPalette && `palette-${colorPalette}`, className],
        })}
        {...props}
      />
    );
  });
  Component.displayName = name;
  return Component;
}

export const Button = createButton("Button", buttonVariants);

/** Square button for a lone icon: give it an `aria-label`. */
export const IconButton = createButton("IconButton", iconButtonVariants);
export type IconButtonProps = ButtonProps;
