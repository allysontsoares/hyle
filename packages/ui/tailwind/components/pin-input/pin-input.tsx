"use client";

/**
 * Pin input on Ark UI's `PinInput`: one box per digit of a code. Typing moves on, pasting fills them
 * all, and `otp` lets phones suggest the code received.
 */
import { PinInput as Ark } from "@ark-ui/react/pin-input";
import type { ComponentProps, ReactNode } from "react";

import type { PinInputSize } from "../../../shared/spec/pin-input.spec";
import { cn as cx } from "tailwind-variants";
import { pinInputClasses } from "./pin-input-variants";

export type PinInputProps = Omit<ComponentProps<typeof Ark.Root>, "children" | "count"> & {
  label?: ReactNode;
  /** Number of boxes. Default 4. */
  length?: number;
  size?: PinInputSize | undefined;
};

/** `onValueComplete` runs when the last box is filled. */
export function PinInput({ label, length = 4, size, className, ...props }: PinInputProps) {
  const classes = pinInputClasses({ size });
  return (
    <Ark.Root count={length} className={cx(classes.root, className)} {...props}>
      {label ? <Ark.Label className={classes.label}>{label}</Ark.Label> : null}
      <Ark.Control className={classes.control}>
        {Array.from({ length }, (_, index) => (
          <Ark.Input key={index} index={index} className={classes.input} />
        ))}
      </Ark.Control>
      <Ark.HiddenInput />
    </Ark.Root>
  );
}
