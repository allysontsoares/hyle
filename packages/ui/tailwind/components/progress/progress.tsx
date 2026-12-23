"use client";

/** Progress on Ark UI's `Progress`: a bar or a circle. `value={null}` means no value yet. */
import { Progress as Ark } from "@ark-ui/react/progress";
import type { ComponentProps, ReactNode } from "react";

import type { ProgressSize } from "../../../shared/spec/progress.spec";
import { cn as cx } from "tailwind-variants";
import { progressClasses } from "./progress-variants";

export type ProgressProps = Omit<ComponentProps<typeof Ark.Root>, "children"> & {
  label?: ReactNode;
  /** Show the percentage. */
  showValue?: boolean;
  size?: ProgressSize | undefined;
};

/** A bar. */
export function Progress({ label, showValue = false, size, className, ...props }: ProgressProps) {
  const classes = progressClasses({ size });
  return (
    <Ark.Root className={cx(classes.root, className)} {...props}>
      {label ? <Ark.Label className={classes.label}>{label}</Ark.Label> : null}
      <Ark.Track className={classes.track}>
        <Ark.Range className={classes.range} />
      </Ark.Track>
      {showValue ? <Ark.ValueText className={classes.valueText} /> : null}
    </Ark.Root>
  );
}

/** A circle. */
export function ProgressCircle({
  label,
  showValue = false,
  size,
  className,
  ...props
}: ProgressProps) {
  const classes = progressClasses({ size });
  return (
    <Ark.Root className={cx(classes.root, className)} {...props}>
      {label ? <Ark.Label className={classes.label}>{label}</Ark.Label> : null}
      <Ark.Circle className={classes.circle}>
        <Ark.CircleTrack className={classes.circleTrack} />
        <Ark.CircleRange className={classes.circleRange} strokeLinecap="round" />
      </Ark.Circle>
      {showValue ? <Ark.ValueText className={classes.valueText} /> : null}
    </Ark.Root>
  );
}
