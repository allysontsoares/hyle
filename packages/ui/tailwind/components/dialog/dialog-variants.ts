/**
 * Park UI's `dialog` slot recipe (Park UI, MIT) as Tailwind classes. As in Park's demo, the
 * close trigger is a ghost `sm` icon button in the top corner. The content has no padding.
 */
import { iconButtonVariants } from "../button/button-variants";

export const dialogClasses = {
  backdrop: [
    "[backdrop-filter:blur(4px)] bg-white-a10 dark:bg-black-a10 fixed top-0 left-0 h-screen w-screen",
    "z-(--z-index-overlay) open:animate-backdrop-in closed:animate-backdrop-out",
  ].join(" "),
  positioner:
    "fixed top-0 left-0 h-dvh w-screen flex items-center justify-center overflow-auto z-(--z-index-modal)",
  content: [
    "bg-bg-default rounded-l3 [box-shadow:var(--shadows-lg)] min-w-(--sizes-sm) relative",
    "open:animate-dialog-in closed:animate-dialog-out",
    // Not in Park, which relies on the page: in a portal, text would take the body color.
    "text-fg-default",
  ].join(" "),
  title: "text-lg leading-7 font-semibold",
  description: "text-fg-muted text-sm leading-5",
  closeTrigger: iconButtonVariants({
    variant: "ghost",
    size: "sm",
    class: "absolute top-2 right-2",
  }),
};
