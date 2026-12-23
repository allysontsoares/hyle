/** Park UI's `popover` slot recipe (Park UI, MIT) as Tailwind classes. */
import { iconButtonVariants } from "../button/button-variants";

/** One class name per slot. */
export const popoverClasses = {
  positioner: "relative",
  content: [
    "bg-bg-default rounded-l3 [box-shadow:var(--shadows-lg)]",
    // Not in Park, which relies on the page: in a portal, text would take the body color.
    "text-fg-default flex flex-col max-w-(--sizes-sm) outline-none p-4 z-(--z-index-popover)",
    // Not in Park: keeps the text off the X in the corner.
    "[&:has(>[data-part=close-trigger])]:pe-12",
    "open:[animation:fadeIn_0.25s_ease-out]",
    "closed:[animation:fadeOut_0.2s_ease-out]",
    "[&[hidden]]:hidden",
  ].join(" "),
  arrow: "[--arrow-size:var(--sizes-3)] [--arrow-background:var(--colors-bg-default)]",
  arrowTip: "border-border-subtle border-l border-t",
  title: "text-sm leading-5 font-medium",
  description: "text-fg-muted text-sm leading-5",
  closeTrigger: iconButtonVariants({
    variant: "ghost",
    size: "sm",
    class: "text-fg-muted absolute top-1 right-1",
  }),
};
