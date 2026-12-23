/** Park UI's `accordion` slot recipe (Park UI, MIT) as tailwind-variants slots. */
import type { AccordionSize } from "../../../shared/spec/accordion.spec";
import { tv } from "../utils/tv";

export type { AccordionSize };

export const accordionVariants = tv({
  slots: {
    root: [
      // Park leaves the color to the page, which may have it as the text's.
      "border-border-subtle border-b border-t w-full",
      "[&>:not([hidden])~:not([hidden])]:border-border-subtle",
      "[&>:not([hidden])~:not([hidden])]:border-t [&>:not([hidden])~:not([hidden])]:border-b-0",
    ],
    itemTrigger: [
      "items-center text-fg-default cursor-pointer flex text-lg font-semibold gap-3",
      "justify-between leading-7 text-left w-full",
      "disabled:text-fg-disabled disabled:cursor-not-allowed",
      // Not in Park: a focus ring.
      "focus-visible:[outline:2px_solid]",
      "focus-visible:[outline-color:var(--colors-border-outline)]",
      "focus-visible:[outline-offset:-2px]",
    ],
    itemIndicator: [
      "text-fg-muted shrink-0 [transform-origin:center] duration-(--durations-normal)",
      "ease-default [transition-property:transform]",
      "open:[transform:rotate(-180deg)]",
      "[&_svg]:size-5",
    ],
    itemContent: [
      "text-fg-muted overflow-hidden",
      "open:animate-collapse-in",
      "closed:animate-collapse-out",
    ],
    itemBody: "",
  },
  // Park pads `itemContent`: there, the padding shows at once and the height jumps.
  variants: { size: { md: { itemTrigger: "py-4", itemBody: "pb-6 pr-8" } } },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function accordionClasses(props: { size?: AccordionSize | undefined } = {}) {
  const s = accordionVariants(props);
  return {
    root: s.root(),
    itemTrigger: s.itemTrigger(),
    itemIndicator: s.itemIndicator(),
    itemContent: s.itemContent(),
    itemBody: s.itemBody(),
  };
}
