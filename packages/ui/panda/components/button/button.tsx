"use client";

import {
  Button as KenosButton,
  type ButtonProps as KenosButtonProps,
} from "@kenos-ui/react-button";
import { forwardRef } from "react";

import type { ButtonSpecProps } from "../../../shared/spec/button.spec";
import { cx } from "../../styled-system/css";
import { buttonClassName, buttonRecipe, iconButtonRecipe } from "./button-recipe";

export type ButtonProps = Omit<KenosButtonProps, "isDisabled" | "disabled"> & ButtonSpecProps;

function createButton(name: string, recipe: typeof buttonRecipe | typeof iconButtonRecipe) {
  const Component = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
    { variant, size, colorPalette, disabled, className, ...props },
    ref,
  ) {
    return (
      <KenosButton
        ref={ref}
        isDisabled={disabled ?? false}
        className={cx(buttonClassName({ variant, size, colorPalette }, recipe), className)}
        {...props}
      />
    );
  });
  Component.displayName = name;
  return Component;
}

export const Button = createButton("Button", buttonRecipe);

/** Square button for a lone icon: give it an `aria-label`. */
export const IconButton = createButton("IconButton", iconButtonRecipe);
export type IconButtonProps = ButtonProps;
