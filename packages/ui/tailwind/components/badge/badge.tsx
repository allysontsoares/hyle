import { forwardRef, type ComponentPropsWithoutRef } from "react";

import type { BadgeSpecProps } from "../../../shared/spec/badge.spec";
import { badgeVariants } from "./badge-variants";

export type BadgeProps = ComponentPropsWithoutRef<"span"> & BadgeSpecProps;

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant, size, colorPalette, className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={badgeVariants({
        variant,
        size,
        class: [colorPalette && `palette-${colorPalette}`, className],
      })}
      {...props}
    />
  );
});
