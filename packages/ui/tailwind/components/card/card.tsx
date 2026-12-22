import type { ComponentProps } from "react";
import { cn as cx } from "tailwind-variants";

import { cardClasses as classes } from "./card-variants";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx(classes.root, className)} {...props} />;
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx(classes.header, className)} {...props} />;
}

/** An `h3`, as in Park. */
export function CardTitle({ className, children, ...props }: ComponentProps<"h3">) {
  return (
    <h3 className={cx(classes.title, className)} {...props}>
      {children}
    </h3>
  );
}

export function CardDescription({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx(classes.description, className)} {...props} />;
}

export function CardBody({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx(classes.body, className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx(classes.footer, className)} {...props} />;
}
