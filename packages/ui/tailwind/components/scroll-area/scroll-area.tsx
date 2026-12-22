"use client";

/**
 * Scroll area on Ark UI's `ScrollArea`: native scrolling with styled scrollbars, shown while the
 * pointer is over the area or it scrolls. Parts for free composition, plus `ScrollArea`.
 */
import { ScrollArea as Ark, useScrollAreaContext } from "@ark-ui/react/scroll-area";
import type { ComponentProps } from "react";
import { cn as cx } from "tailwind-variants";

import { scrollAreaClasses as classes } from "./scroll-area-variants";

export { useScrollAreaContext };

/** Give it a `height` or `max-height`. */
export function ScrollAreaRoot({ className, ...props }: ComponentProps<typeof Ark.Root>) {
  return <Ark.Root className={cx(classes.root, className)} {...props} />;
}

export function ScrollAreaViewport({ className, ...props }: ComponentProps<typeof Ark.Viewport>) {
  const { hasOverflowX, hasOverflowY } = useScrollAreaContext();
  return (
    <Ark.Viewport
      // Ark makes it focusable only when both axes scroll; the keyboard needs either.
      tabIndex={hasOverflowX || hasOverflowY ? 0 : undefined}
      className={cx(classes.viewport, className)}
      {...props}
    />
  );
}

export const ScrollAreaContent = Ark.Content;

/** A scrollbar with its thumb, vertical unless `orientation` says otherwise. */
export function ScrollAreaScrollbar({
  className,
  ...props
}: Omit<ComponentProps<typeof Ark.Scrollbar>, "children">) {
  return (
    <Ark.Scrollbar className={cx(classes.scrollbar, className)} {...props}>
      <Ark.Thumb className={classes.thumb} />
    </Ark.Scrollbar>
  );
}

/** Keeps the two scrollbars from overlapping. */
export const ScrollAreaCorner = Ark.Corner;

export type ScrollAreaProps = ComponentProps<typeof Ark.Root> & {
  /** Which scrollbars to render. Default `vertical`. */
  orientation?: "vertical" | "horizontal" | "both" | undefined;
};

/** Everything around `children`. Give it a `height` or `max-height`. */
export function ScrollArea({ orientation = "vertical", children, ...props }: ScrollAreaProps) {
  return (
    <ScrollAreaRoot {...props}>
      <ScrollAreaViewport>
        <ScrollAreaContent>{children}</ScrollAreaContent>
      </ScrollAreaViewport>
      {orientation !== "horizontal" ? <ScrollAreaScrollbar /> : null}
      {orientation !== "vertical" ? <ScrollAreaScrollbar orientation="horizontal" /> : null}
      {orientation === "both" ? <ScrollAreaCorner /> : null}
    </ScrollAreaRoot>
  );
}
