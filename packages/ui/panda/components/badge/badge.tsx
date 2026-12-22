import { forwardRef, type ComponentPropsWithoutRef } from "react";

import type { BadgeSpecProps } from "../../../shared/spec/badge.spec";
import { cx } from "../../styled-system/css";
import { badgeClassName } from "./badge-recipe";

export type BadgeProps = ComponentPropsWithoutRef<"span"> & BadgeSpecProps;

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant, size, colorPalette, className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx(badgeClassName({ variant, size, colorPalette }), className)}
      {...props}
    />
  );
});
