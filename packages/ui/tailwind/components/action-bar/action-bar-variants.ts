/** Action bar styles for Tailwind. Park UI has no recipe for it: the look comes from the tokens. */
import type { ActionBarPlacement } from "../../../shared/spec/action-bar.spec";
import { iconButtonVariants } from "../button/button-variants";
import { tv } from "../utils/tv";

export type { ActionBarPlacement };

export const actionBarVariants = tv({
  slots: {
    positioner: [
      "fixed left-0 bottom-[calc(env(safe-area-inset-bottom)+1rem)] flex px-4 pointer-events-none",
      // Stays in place when a dialog locks the scroll and the page's scrollbar goes away.
      "right-[var(--scrollbar-width,0px)]",
      // Over the page, under a dialog that one of its actions opens.
      "z-(--z-index-banner)",
    ],
    content: [
      "bg-bg-default text-fg-default border border-border-subtle rounded-l3 p-2",
      "[box-shadow:var(--shadows-lg)] flex flex-wrap items-center gap-2 pointer-events-auto",
      "text-sm leading-5 outline-none [&[hidden]]:hidden",
      "open:[animation:slide-in_0.25s_var(--easings-emphasized-in)]",
      "closed:[animation:slide-out_0.15s_var(--easings-emphasized-out)]",
      "motion-reduce:open:[animation:fade-in_0.15s] motion-reduce:closed:[animation:fade-out_0.15s]",
    ],
    selection: "px-2 font-medium tabular-nums whitespace-nowrap",
    separator: "bg-border-subtle h-5 w-px",
  },
  variants: {
    placement: {
      bottom: { positioner: "justify-center" },
      "bottom-start": { positioner: "justify-start" },
      "bottom-end": { positioner: "justify-end" },
    },
  },
  defaultVariants: { placement: "bottom" },
});

const closeTrigger = iconButtonVariants({ variant: "ghost", size: "sm", class: "text-fg-muted" });

/** One class name per slot. */
export function actionBarClasses(props: { placement?: ActionBarPlacement | undefined } = {}) {
  const s = actionBarVariants(props);
  return {
    positioner: s.positioner(),
    content: s.content(),
    selection: s.selection(),
    separator: s.separator(),
    closeTrigger,
  };
}
