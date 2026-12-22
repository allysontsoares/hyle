/** Scroll area styles for Tailwind. Park UI has no recipe for it: the look comes from the tokens. */
import { cn as cx } from "tailwind-variants";

/** One class name per slot. */
export const scrollAreaClasses = {
  // A column, so the viewport follows the root's `height` or `max-height`.
  root: "flex flex-col overflow-hidden w-full",
  viewport: cx(
    "rounded-[inherit] flex-1 min-h-0 outline-none",
    "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
    // Inside the box: the root clips what is outside.
    "focus-visible:[outline:2px_solid_var(--colors-border-outline)] focus-visible:-outline-offset-2",
  ),
  scrollbar: cx(
    "flex opacity-0 p-0.5 transition-[opacity] duration-(--durations-normal) ease-default",
    "data-[orientation=vertical]:w-2.5",
    "data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col",
    "[&:is([data-hover],[data-scrolling],[data-dragging])]:opacity-100",
    // Not `display: none`: Ark measures the scrollbar to size the thumb.
    "[&[data-orientation=vertical]:not([data-overflow-y])]:invisible",
    "[&[data-orientation=horizontal]:not([data-overflow-x])]:invisible",
  ),
  thumb: cx(
    "bg-gray-a7 rounded-full flex-1",
    "transition-[background-color] duration-(--durations-normal) ease-default",
    // Not `hover:`: Ark sets `data-hover` here while the pointer is anywhere in the area.
    "[&:is(:hover,[data-dragging])]:bg-gray-a9",
  ),
};
