"use client";

/**
 * Copy to clipboard on Ark UI's `Clipboard`: the trigger copies the root's `value` and shows a
 * check for a moment. Parts for free composition, plus `Clipboard`: label, input and trigger.
 */
import { Clipboard as Ark } from "@ark-ui/react/clipboard";
import type { ComponentProps, ReactNode } from "react";

import { cn as cx } from "tailwind-variants";
import { clipboardClasses as classes } from "./clipboard-variants";

export { useClipboardContext } from "@ark-ui/react/clipboard";

export type ClipboardRootProps = ComponentProps<typeof Ark.Root>;

export function ClipboardRoot({ className, ...props }: ClipboardRootProps) {
  return <Ark.Root className={cx(classes.root, className)} {...props} />;
}

export function ClipboardLabel({ className, ...props }: ComponentProps<typeof Ark.Label>) {
  return <Ark.Label className={cx(classes.label, className)} {...props} />;
}

/** Holds the input and the trigger side by side. */
export function ClipboardControl({ className, ...props }: ComponentProps<typeof Ark.Control>) {
  return <Ark.Control className={cx(classes.control, className)} {...props} />;
}

/** The value, read-only; selects itself on focus. */
export function ClipboardInput({ className, ...props }: ComponentProps<typeof Ark.Input>) {
  return <Ark.Input className={cx(classes.input, className)} {...props} />;
}

/** The value as plain text. */
export const ClipboardValueText = Ark.ValueText;

const Icon = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d={d} />
  </svg>
);
const CopyIcon = () => (
  <Icon d="M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
);
const CheckIcon = () => <Icon d="M20 6 9 17l-5-5" />;

/** A copy icon that turns into a check; pass `children` and `copied` for your own. */
export function ClipboardIndicator({
  children = <CopyIcon />,
  copied = <CheckIcon />,
  ...props
}: ComponentProps<typeof Ark.Indicator>) {
  return (
    <Ark.Indicator copied={copied} {...props}>
      {children}
    </Ark.Indicator>
  );
}

/** An icon button that copies. With `asChild`, your own button does, unstyled. */
export function ClipboardTrigger({
  asChild,
  className,
  children,
  ...props
}: ComponentProps<typeof Ark.Trigger>) {
  if (asChild)
    return (
      <Ark.Trigger asChild className={className} {...props}>
        {children}
      </Ark.Trigger>
    );
  return (
    <Ark.Trigger className={cx(classes.trigger, className)} {...props}>
      {children ?? <ClipboardIndicator />}
    </Ark.Trigger>
  );
}

export type ClipboardProps = Omit<ClipboardRootProps, "children"> & { label?: ReactNode };

/** A read-only input with the value, and the button that copies it. */
export function Clipboard({ label, ...props }: ClipboardProps) {
  return (
    <ClipboardRoot {...props}>
      {label ? <ClipboardLabel>{label}</ClipboardLabel> : null}
      <ClipboardControl>
        <ClipboardInput {...(!label && { "aria-label": "Value to copy" })} />
        <ClipboardTrigger />
      </ClipboardControl>
    </ClipboardRoot>
  );
}
