"use client";

/**
 * Toasts on Ark UI's `Toast`. Create a toaster once, outside components, render `<Toaster>` near
 * the root of the app, and call `toaster.create({ title, description })` from anywhere.
 */
import { Portal } from "@ark-ui/react/portal";
import { Toast as Ark, Toaster as ArkToaster, type CreateToasterReturn } from "@ark-ui/react/toast";

import { toastClasses as classes } from "./toast-variants";

export { createToaster } from "@ark-ui/react/toast";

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

export interface ToasterProps {
  toaster: CreateToasterReturn;
  /** Accessible name of the close buttons. Default `Close`. */
  closeLabel?: string;
}

/** Shows the toasts of `toaster`, at the end of `<body>`. */
export function Toaster({ toaster, closeLabel = "Close" }: ToasterProps) {
  return (
    <Portal>
      <ArkToaster toaster={toaster}>
        {(toast) => (
          <Ark.Root className={classes.root}>
            {toast.title ? <Ark.Title className={classes.title}>{toast.title}</Ark.Title> : null}
            {toast.description ? (
              <Ark.Description className={classes.description}>{toast.description}</Ark.Description>
            ) : null}
            {toast.action ? (
              <Ark.ActionTrigger className={classes.actionTrigger}>
                {toast.action.label}
              </Ark.ActionTrigger>
            ) : null}
            {toast.closable === false ? null : (
              <Ark.CloseTrigger aria-label={closeLabel} className={classes.closeTrigger}>
                <CloseIcon />
              </Ark.CloseTrigger>
            )}
          </Ark.Root>
        )}
      </ArkToaster>
    </Portal>
  );
}
