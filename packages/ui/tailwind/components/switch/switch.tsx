"use client";

/** Switch on Ark UI's `Switch`: on or off, with a hidden native input for forms. */
import { Switch as Ark } from "@ark-ui/react/switch";
import type { ComponentProps } from "react";

import type { SwitchSize } from "../../../shared/spec/switch.spec";
import { cn as cx } from "tailwind-variants";
import { switchClasses } from "./switch-variants";

export type SwitchProps = ComponentProps<typeof Ark.Root> & { size?: SwitchSize | undefined };

/** The switch with its label as children. Without children, pass an `aria-label`. */
export function Switch({
  size,
  className,
  children,
  "aria-label": ariaLabel,
  ...props
}: SwitchProps) {
  const classes = switchClasses({ size });
  return (
    <Ark.Root className={cx(classes.root, className)} {...props}>
      <Ark.Control className={classes.control}>
        <Ark.Thumb className={classes.thumb} />
      </Ark.Control>
      {children ? <Ark.Label className={classes.label}>{children}</Ark.Label> : null}
      <Ark.HiddenInput aria-label={ariaLabel} />
    </Ark.Root>
  );
}
