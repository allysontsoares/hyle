"use client";

/**
 * Bar of actions for the selected items, at the bottom of the window. Built on Ark UI's `Popover`
 * for its exit animation, Escape and stacking with dialogs. It never takes focus from the list.
 */
import { Popover as Ark } from "@ark-ui/react/popover";
import { Portal } from "@ark-ui/react/portal";
import { createContext, useContext, useMemo, type ComponentProps } from "react";

import type { ActionBarPlacement } from "../../../shared/spec/action-bar.spec";
import { cn as cx } from "tailwind-variants";
import { actionBarClasses } from "./action-bar-variants";

const ClassesContext = createContext(actionBarClasses());
const useClasses = () => useContext(ClassesContext);

export type ActionBarProps = Omit<
  ComponentProps<typeof Ark.Root>,
  "modal" | "portalled" | "positioning"
>;

/** Control it with `open`. Clicks on the page keep it open; Escape asks to close it. */
export function ActionBar(props: ActionBarProps) {
  return (
    <Ark.Root
      autoFocus={false}
      closeOnInteractOutside={false}
      portalled={false}
      lazyMount
      unmountOnExit
      {...props}
    />
  );
}

export type ActionBarContentProps = ComponentProps<typeof Ark.Content> & {
  /** Side of the window. Default `bottom`, at the center. */
  placement?: ActionBarPlacement | undefined;
  /** Render at the end of `<body>`. Default `true`. */
  portal?: boolean;
};

/** The bar. Name it with an `aria-label` if "Actions" says too little. */
export function ActionBarContent({
  placement,
  portal = true,
  className,
  ...props
}: ActionBarContentProps) {
  const classes = useMemo(() => actionBarClasses({ placement }), [placement]);
  return (
    <ClassesContext.Provider value={classes}>
      <Portal disabled={!portal}>
        <div className={classes.positioner}>
          <Ark.Content aria-label="Actions" className={cx(classes.content, className)} {...props} />
        </div>
      </Portal>
    </ClassesContext.Provider>
  );
}

/** How many items are selected. Screen readers hear it change. */
export function ActionBarSelection({ className, ...props }: ComponentProps<"output">) {
  return <output className={cx(useClasses().selection, className)} {...props} />;
}

export function ActionBarSeparator({ className, ...props }: ComponentProps<"div">) {
  return <div aria-hidden className={cx(useClasses().separator, className)} {...props} />;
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

/** An X that closes the bar. With `asChild`, closes it from your own button, unstyled. */
export function ActionBarCloseTrigger({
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
    <Ark.CloseTrigger
      aria-label="Clear selection"
      className={cx(classes.closeTrigger, className)}
      {...props}
    >
      {children ?? <CloseIcon />}
    </Ark.CloseTrigger>
  );
}
