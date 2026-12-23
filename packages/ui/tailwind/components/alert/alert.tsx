/**
 * Alert: a message in the flow of the page. It has no role by default; give it `role="alert"` when
 * it appears in response to something the reader did, so screen readers announce it.
 */
import type { ComponentProps } from "react";

import { cn as cx } from "tailwind-variants";
import { alertClasses as classes } from "./alert-variants";

/** Holds the icon and the content side by side. */
export function Alert({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx(classes.root, className)} {...props} />;
}

/** An `<svg>`: pass its paths, or spread your icon component's props. */
export function AlertIcon({ className, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cx(classes.icon, className)}
      {...props}
    >
      {props.children ?? <path d="M12 16v-4M12 8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0" />}
    </svg>
  );
}

export function AlertContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx(classes.content, className)} {...props} />;
}

export function AlertTitle({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx(classes.title, className)} {...props} />;
}

export function AlertDescription({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx(classes.description, className)} {...props} />;
}
