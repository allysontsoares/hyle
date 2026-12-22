/**
 * Park UI's `drawer` slot recipe (Park UI, MIT) as tailwind-variants slots. As in Park's demo, the
 * close trigger is a ghost icon button in the top corner.
 */
import type { DrawerVariant } from "../../../shared/spec/drawer.spec";
import { iconButtonVariants } from "../button/button-variants";
import { tv } from "../utils/tv";

export type { DrawerVariant };

export const drawerVariants = tv({
  slots: {
    backdrop: [
      "[backdrop-filter:blur(4px)] bg-white-a10 dark:bg-black-a10 fixed top-0 left-0 h-screen w-screen",
      "z-(--z-index-overlay) open:animate-backdrop-in closed:animate-backdrop-out",
      // Not in Park: fades as the drawer is swiped away.
      "data-swiping:opacity-[calc(1-var(--drawer-swipe-progress))]",
    ],
    positioner:
      "fixed top-0 h-dvh w-screen sm:w-(--sizes-sm) flex items-center justify-center z-(--z-index-modal)",
    content: [
      "bg-bg-default [box-shadow:var(--shadows-lg)] size-full outline-none [&[hidden]]:hidden",
      "grid grid-cols-[1fr] grid-rows-[auto_1fr_auto] [grid-template-areas:'header'_'body'_'footer']",
      // Not in Park, which relies on the page: in a portal, text would take the body color.
      "text-fg-default",
      // Not in Park, which has no swipe: back in place when let go before the threshold.
      "transition-[transform] duration-(--durations-normal) ease-default",
      // The exit animation starts from the edge: keep the distance already swiped.
      "closed:[translate:var(--drawer-translate-x,0px)]",
      "[&>:not([hidden])~:not([hidden])]:border-t [&>:not([hidden])~:not([hidden])]:border-b-0",
      // Park leaves the color to the page, which may have it as the text's.
      "[&>:not([hidden])~:not([hidden])]:border-border-subtle",
    ],
    header: "flex flex-col gap-1 [grid-area:header] pt-4 pb-4 px-4 md:pt-6 md:px-6",
    title: "text-fg-default text-xl leading-[1.875rem] font-semibold",
    description: "text-fg-muted text-sm leading-5",
    // Park scrolls the body with the browser's bar; here a scroll area inside it does.
    body: "flex flex-col [grid-area:body] min-h-0 overflow-hidden",
    bodyContent: "flex flex-col p-4 md:p-6",
    footer: "flex [grid-area:footer] justify-end py-4 px-4 md:px-6",
  },
  variants: {
    variant: {
      left: {
        positioner: "left-0",
        content: "open:animate-drawer-in-left closed:animate-drawer-out-left",
      },
      right: {
        positioner: "right-0",
        content: "open:animate-drawer-in-right closed:animate-drawer-out-right",
      },
    },
  },
  defaultVariants: { variant: "right" },
});

const closeTrigger = iconButtonVariants({ variant: "ghost", class: "absolute top-3 right-4" });

/** One class name per slot. */
export function drawerClasses(props: { variant?: DrawerVariant | undefined } = {}) {
  const s = drawerVariants(props);
  return {
    backdrop: s.backdrop(),
    positioner: s.positioner(),
    content: s.content(),
    header: s.header(),
    title: s.title(),
    description: s.description(),
    body: s.body(),
    bodyContent: s.bodyContent(),
    footer: s.footer(),
    closeTrigger,
  };
}
