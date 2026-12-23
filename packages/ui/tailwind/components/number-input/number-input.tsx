"use client";

/**
 * Number input on Ark UI's `NumberInput`: typing, arrow keys and step buttons, with `min`, `max`,
 * `step` and `formatOptions` (as in `Intl.NumberFormat`) in the reader's `locale`.
 */
import { NumberInput as Ark } from "@ark-ui/react/number-input";
import type { ComponentProps, ReactNode } from "react";

import type { NumberInputSize } from "../../../shared/spec/number-input.spec";
import { cn as cx } from "tailwind-variants";
import { numberInputClasses } from "./number-input-variants";

export type NumberInputProps = Omit<ComponentProps<typeof Ark.Root>, "children"> & {
  /** Without it, pass an `aria-label`. */
  label?: ReactNode;
  placeholder?: string | undefined;
  size?: NumberInputSize | undefined;
};

const Chevron = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d={d} />
  </svg>
);

/** Label, field and step buttons. `onValueChange` gives `value` (text) and `valueAsNumber`. */
export function NumberInput({
  label,
  placeholder,
  size,
  className,
  "aria-label": ariaLabel,
  ...props
}: NumberInputProps) {
  const classes = numberInputClasses({ size });
  return (
    <Ark.Root className={cx(classes.root, className)} {...props}>
      {label ? <Ark.Label className={classes.label}>{label}</Ark.Label> : null}
      <Ark.Control className={classes.control}>
        <Ark.Input className={classes.input} placeholder={placeholder} aria-label={ariaLabel} />
        <Ark.IncrementTrigger className={classes.incrementTrigger}>
          <Chevron d="m18 15-6-6-6 6" />
        </Ark.IncrementTrigger>
        <Ark.DecrementTrigger className={classes.decrementTrigger}>
          <Chevron d="m6 9 6 6 6-6" />
        </Ark.DecrementTrigger>
      </Ark.Control>
    </Ark.Root>
  );
}
