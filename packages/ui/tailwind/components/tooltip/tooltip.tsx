"use client";

/** Tooltip on Ark UI's `Tooltip`: a short hint on hover and keyboard focus. */
import { Portal } from "@ark-ui/react/portal";
import { Tooltip as Ark } from "@ark-ui/react/tooltip";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn as cx } from "tailwind-variants";
import { tooltipClasses as classes } from "./tooltip-variants";

export type TooltipProps = Omit<ComponentProps<typeof Ark.Root>, "children"> & {
  /** The hint. */
  content: ReactNode;
  /** The element it describes: one that takes focus and a ref, such as a `Button`. */
  children: ReactElement;
  className?: string | undefined;
  /** Render at the end of `<body>`. Default `true`. */
  portal?: boolean;
};

export function Tooltip({ content, children, className, portal = true, ...props }: TooltipProps) {
  return (
    <Ark.Root lazyMount unmountOnExit {...props}>
      <Ark.Trigger asChild>{children}</Ark.Trigger>
      <Portal disabled={!portal}>
        <Ark.Positioner>
          <Ark.Content className={cx(classes.content, className)}>{content}</Ark.Content>
        </Ark.Positioner>
      </Portal>
    </Ark.Root>
  );
}
