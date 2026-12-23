import type { ComponentProps } from "react";

import { cx } from "../../styled-system/css";
import { skeletonClasses } from "./skeleton-recipe";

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
