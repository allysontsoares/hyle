/**
 * Park UI's `toast` slot recipe (Park UI, MIT) as Tailwind classes. Ark places the toasts and
 * stacks them.
 */
import { buttonVariants, iconButtonVariants } from "../button/button-variants";

/** One class name per slot. */
export const toastClasses = {
  root: [
    "bg-bg-default rounded-l3 [box-shadow:var(--shadows-lg)]",
    // Not in Park, which relies on the page: in a portal, text would take the body color.
    "text-fg-default min-w-(--sizes-xs) p-4 relative [overflow-wrap:anywhere]",
    // Park's keyframes are not in its CSS: the toast slides with the position Ark computes.
    "h-[var(--height)] [opacity:var(--opacity)] [scale:var(--scale)]",
    "[translate:var(--x)_var(--y)_0] duration-(--durations-slow)",
    "[transition-property:translate,scale,opacity,height]",
    "ease-[cubic-bezier(0.21,1.02,0.73,1)] [will-change:translate,opacity,scale]",
    "z-[var(--z-index)]",
    "closed:duration-(--durations-fast)",
  ].join(" "),
  title: "text-fg-default text-sm leading-5 font-semibold pr-8",
  description: "text-fg-muted text-sm leading-5 pr-8",
  actionTrigger: buttonVariants({ variant: "link", size: "sm", class: "mt-2" }),
  closeTrigger: iconButtonVariants({
    variant: "ghost",
    size: "sm",
    class: "absolute top-3 right-3",
  }),
};
