"use client";

/**
 * Checkbox on Ark UI's `Checkbox`: checked, unchecked or indeterminate, with a hidden native
 * input for forms. Inside a `Field` it takes its ids and states. `CheckboxGroup` holds the values
 * of several.
 */
import { Checkbox as Ark } from "@ark-ui/react/checkbox";
import type { ComponentProps } from "react";

import type { CheckboxSize } from "../../../shared/spec/checkbox.spec";
import { cn as cx } from "tailwind-variants";
import { checkboxClasses } from "./checkbox-variants";

export type CheckboxProps = ComponentProps<typeof Ark.Root> & { size?: CheckboxSize | undefined };

const Icon = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d={d} />
  </svg>
);

/** The box with its label as children. Without children, pass an `aria-label`. */
export function Checkbox({
  size,
  className,
  children,
  "aria-label": ariaLabel,
  ...props
}: CheckboxProps) {
  const classes = checkboxClasses({ size });
  return (
    <Ark.Root className={cx(classes.root, className)} {...props}>
      <Ark.Control className={classes.control}>
        <Ark.Indicator>
          <Icon d="M20 6 9 17l-5-5" />
        </Ark.Indicator>
        <Ark.Indicator indeterminate>
          <Icon d="M5 12h14" />
        </Ark.Indicator>
      </Ark.Control>
      <Ark.HiddenInput aria-label={ariaLabel} />
      {children ? <Ark.Label className={classes.label}>{children}</Ark.Label> : null}
    </Ark.Root>
  );
}

/** Shares `value` (an array), `name` and states with the checkboxes inside; unstyled. */
export const CheckboxGroup = Ark.Group;
