"use client";

/** Accordion on Ark UI's `Accordion`: sections that open one at a time, or several with `multiple`. */
import { Accordion as Ark } from "@ark-ui/react/accordion";
import type { ComponentProps } from "react";

import { cn as cx } from "tailwind-variants";
import { accordionClasses } from "./accordion-variants";

const classes = accordionClasses();

export type AccordionProps = ComponentProps<typeof Ark.Root>;

/** `collapsible` lets the open section close; `multiple` lets several be open. */
export function Accordion({ className, ...props }: AccordionProps) {
  return <Ark.Root className={cx(classes.root, className)} {...props} />;
}

/** A section: a trigger and its content. */
export const AccordionItem = Ark.Item;

/** Opens and closes the section. The arrow comes with it. */
export function AccordionTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof Ark.ItemTrigger>) {
  return (
    <Ark.ItemTrigger className={cx(classes.itemTrigger, className)} {...props}>
      {children}
      <Ark.ItemIndicator className={classes.itemIndicator}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </Ark.ItemIndicator>
    </Ark.ItemTrigger>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: ComponentProps<typeof Ark.ItemContent>) {
  return (
    <Ark.ItemContent className={cx(classes.itemContent, className)} {...props}>
      <div className={classes.itemBody}>{children}</div>
    </Ark.ItemContent>
  );
}
