"use client";

/**
 * Popover on Ark UI's `Popover`: a floating box with its own controls, closed by Escape or a click
 * outside. The page stays usable, unless `modal`.
 */
import { Popover as Ark } from "@ark-ui/react/popover";
import { Portal } from "@ark-ui/react/portal";
import type { ComponentProps } from "react";

import { cn as cx } from "tailwind-variants";
import { Button, type ButtonProps } from "../button";
import { popoverClasses as classes } from "./popover-variants";

export { usePopoverContext } from "@ark-ui/react/popover";

export type PopoverProps = ComponentProps<typeof Ark.Root>;

/** Content is mounted on open and unmounted after the exit animation, unless overridden. */
export function Popover(props: PopoverProps) {
  return <Ark.Root lazyMount unmountOnExit {...props} />;
}

/** A `Button` that opens the popover. */
export function PopoverTrigger(props: ButtonProps) {
  return (
    <Ark.Trigger asChild>
      <Button {...props} />
    </Ark.Trigger>
  );
}

/** Places the popover by another element than the trigger; unstyled. */
export const PopoverAnchor = Ark.Anchor;

export type PopoverContentProps = ComponentProps<typeof Ark.Content> & {
  /** Points at the trigger. */
  arrow?: boolean;
  /** Render at the end of `<body>`. Default `true`. */
  portal?: boolean;
};

export function PopoverContent({
  arrow = false,
  portal = true,
  className,
  children,
  ...props
}: PopoverContentProps) {
  return (
    <Portal disabled={!portal}>
      <Ark.Positioner className={classes.positioner}>
        <Ark.Content className={cx(classes.content, className)} {...props}>
          {arrow ? (
            <Ark.Arrow className={classes.arrow}>
              <Ark.ArrowTip className={classes.arrowTip} />
            </Ark.Arrow>
          ) : null}
          {children}
        </Ark.Content>
      </Ark.Positioner>
    </Portal>
  );
}

export function PopoverTitle({ className, ...props }: ComponentProps<typeof Ark.Title>) {
  return <Ark.Title className={cx(classes.title, className)} {...props} />;
}

export function PopoverDescription({
  className,
  ...props
}: ComponentProps<typeof Ark.Description>) {
  return <Ark.Description className={cx(classes.description, className)} {...props} />;
}

const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

/** The X in the corner. With `asChild`, closes the popover from your own button, unstyled. */
export function PopoverCloseTrigger({
  asChild,
  className,
  children,
  ...props
}: ComponentProps<typeof Ark.CloseTrigger>) {
  if (asChild)
    return (
      <Ark.CloseTrigger asChild className={className} {...props}>
        {children}
      </Ark.CloseTrigger>
    );
  return (
    <Ark.CloseTrigger aria-label="Close" className={cx(classes.closeTrigger, className)} {...props}>
      {children ?? <CloseIcon />}
    </Ark.CloseTrigger>
  );
}
