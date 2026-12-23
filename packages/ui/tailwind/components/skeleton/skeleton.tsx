import type { ComponentProps } from "react";

import { cn as cx } from "tailwind-variants";
import { skeletonClasses } from "./skeleton-variants";

export type SkeletonProps = ComponentProps<"div"> & {
  /** `false` shows the children as they are. Default `true`. */
  loading?: boolean;
};

/**
 * Placeholder while content loads. Give it a size, or wrap the content: it takes its shape and
 * hides it.
 */
export function Skeleton({ loading = true, className, children, ...props }: SkeletonProps) {
  if (!loading) return children;
  return (
    <div aria-hidden inert className={cx(skeletonClasses.self, className)} {...props}>
      {children}
    </div>
  );
}
