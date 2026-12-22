"use client";

/**
 * Side panel on Ark UI's `Drawer`: a modal with focus trap, Escape and outside click, scroll lock
 * and animated exit, that can also be swiped back to its edge to close.
 */
import { Drawer as Ark } from "@ark-ui/react/drawer";
import { Portal } from "@ark-ui/react/portal";
import { createContext, useContext, useMemo, type ComponentProps } from "react";

import type { DrawerVariant } from "../../../shared/spec/drawer.spec";
import { cn as cx } from "tailwind-variants";
import { Button, type ButtonProps } from "../button";
import { ScrollArea } from "../scroll-area";
import { drawerClasses } from "./drawer-variants";

export { useDrawerContext } from "@ark-ui/react/drawer";

/** The root's side, as class names for every part. */
const ClassesContext = createContext(drawerClasses());
const useClasses = () => useContext(ClassesContext);

export type DrawerProps = Omit<ComponentProps<typeof Ark.Root>, "swipeDirection"> & {
  /** The edge it slides from. Default `right`. */
  variant?: DrawerVariant | undefined;
};

/** Content is mounted on open and unmounted after the exit animation, unless overridden. */
export function Drawer({ variant, ...props }: DrawerProps) {
  const classes = useMemo(() => drawerClasses({ variant }), [variant]);
  return (
    <ClassesContext.Provider value={classes}>
      <Ark.Root
        lazyMount
        unmountOnExit
        swipeDirection={variant === "left" ? "start" : "end"}
        {...props}
      />
    </ClassesContext.Provider>
  );
}

/** A `Button` that opens the drawer. */
export function DrawerTrigger(props: ButtonProps) {
  return (
    <Ark.Trigger asChild>
      <Button {...props} />
    </Ark.Trigger>
  );
}

export type DrawerContentProps = ComponentProps<typeof Ark.Content> & {
  /** Render at the end of `<body>`. Default `true`. */
  portal?: boolean;
};

/** The panel, with its backdrop. Holds the header, body and footer. */
export function DrawerContent({ className, portal = true, ...props }: DrawerContentProps) {
  const classes = useClasses();
  return (
    <Portal disabled={!portal}>
      <Ark.Backdrop className={classes.backdrop} />
      <Ark.Positioner className={classes.positioner}>
        <Ark.Content className={cx(classes.content, className)} {...props} />
      </Ark.Positioner>
    </Portal>
  );
}

export function DrawerHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx(useClasses().header, className)} {...props} />;
}

export function DrawerTitle({ className, ...props }: ComponentProps<typeof Ark.Title>) {
  return <Ark.Title className={cx(useClasses().title, className)} {...props} />;
}

export function DrawerDescription({ className, ...props }: ComponentProps<typeof Ark.Description>) {
  return <Ark.Description className={cx(useClasses().description, className)} {...props} />;
}

/** Fills the panel between header and footer, and scrolls. */
export function DrawerBody({ className, ...props }: ComponentProps<"div">) {
  const classes = useClasses();
  return (
    <div className={classes.body}>
      <ScrollArea>
        <div className={cx(classes.bodyContent, className)} {...props} />
      </ScrollArea>
    </div>
  );
}

export function DrawerFooter({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx(useClasses().footer, className)} {...props} />;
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

/**
 * The X in the corner: put it in the header. With `asChild`, closes the drawer from your own
 * button, unstyled.
 */
export function DrawerCloseTrigger({
  asChild,
  className,
  children,
  ...props
}: ComponentProps<typeof Ark.CloseTrigger>) {
  const classes = useClasses();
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
