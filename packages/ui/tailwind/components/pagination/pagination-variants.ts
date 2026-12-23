/**
 * Park UI's `pagination` slot recipe (Park UI, MIT) as Tailwind classes. As in Park's demo,
 * pages are outline buttons and the arrows ghost icon buttons.
 */
import { buttonVariants, iconButtonVariants } from "../button/button-variants";

/** One class name per slot. */
export const paginationClasses = {
  root: "flex flex-wrap gap-2.5",
  ellipsis: "items-center text-fg-default inline-flex font-semibold px-2",
  item: buttonVariants({ variant: "outline", class: "tabular-nums" }),
  prevTrigger: iconButtonVariants({ variant: "ghost" }),
  nextTrigger: iconButtonVariants({ variant: "ghost" }),
};
