"use client";

/**
 * Modal dialog on Ark UI's `Dialog`: focus trap, Escape and outside click, scroll lock and
 * animated exit.
 */
import { Dialog as Ark } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";
import type { ComponentProps } from "react";
import { cn as cx } from "tailwind-variants";

import { Button, type ButtonProps } from "../button";
import { dialogClasses as classes } from "./dialog-variants";

export { useDialogContext } from "@ark-ui/react/dialog";

export type DialogProps = ComponentProps<typeof Ark.Root>;

/** Content is mounted on open and unmounted after the exit animation, unless overridden. */
export function Dialog(props: DialogProps) {
  return <Ark.Root lazyMount unmountOnExit {...props} />;
}

/** A `Button` that opens the dialog. */
export function DialogTrigger(props: ButtonProps) {
  return (
    <Ark.Trigger asChild>
      <Button {...props} />
    </Ark.Trigger>
  );
}

export type DialogContentProps = ComponentProps<typeof Ark.Content> & {
  /** Render at the end of `<body>`. Default `true`. */
  portal?: boolean;
};

/** The dialog box, with its backdrop and the positioner that centers it. */
export function DialogContent({ className, portal = true, ...props }: DialogContentProps) {
  return (
    <Portal disabled={!portal}>
      <Ark.Backdrop className={classes.backdrop} />
      <Ark.Positioner className={classes.positioner}>
        <Ark.Content className={cx(classes.content, className)} {...props} />
      </Ark.Positioner>
    </Portal>
  );
}

export function DialogTitle({ className, ...props }: ComponentProps<typeof Ark.Title>) {
  return <Ark.Title className={cx(classes.title, className)} {...props} />;
}

export function DialogDescription({ className, ...props }: ComponentProps<typeof Ark.Description>) {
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

/** The X in the corner. With `asChild`, closes the dialog from your own button, unstyled. */
export function DialogCloseTrigger({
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
