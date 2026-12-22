/**
 * Park UI's `datePicker` recipe (Park UI, MIT) for Tailwind, with the compositions of Park's demo:
 * the trigger is an outline icon button, navigation and day cells are ghost `sm` icon buttons,
 * the view trigger is a ghost `sm` button, month and year cells are ghost buttons.
 */
import { buttonVariants, iconButtonVariants } from "../button/button-variants";
import { inputVariants } from "../input/input-variants";

export const datePickerClasses = {
  root: "palette-accent flex flex-col gap-1.5",
  label: "text-fg-default text-sm leading-5 font-medium",
  control: "flex flex-row gap-2",
  /** Kenos' input is a group of segments: Park's input box, focused when a segment is. */
  input: inputVariants({
    class: [
      "flex items-center cursor-text focus-within:[box-shadow:0_0_0_1px_var(--colors-color-palette-default)] focus-within:border-palette-default",
      // Kenos sets width, padding and background inline on each segment, hence `!`.
      "[&_[data-segment]]:rounded-l1 [&_[data-segment]]:box-content [&_[data-segment]]:caret-transparent",
      "[&_[data-segment]]:px-0.5! [&_[data-segment]::selection]:bg-transparent",
      "[&_[data-segment]:focus]:bg-palette-default! [&_[data-segment]:focus]:text-palette-fg",
      "[&_[data-segment]:focus::placeholder]:text-palette-fg",
      "[&_[data-separator]]:text-fg-muted [&_[data-separator]]:select-none",
    ],
  }),
  trigger: iconButtonVariants({ variant: "outline" }),
  /**
   * Kenos' content is the floating element: Floating UI positions it with `transform`. Park's
   * box and its `fadeIn` (which animates `transform` too) go on a div inside, as Ark's
   * positioner / content pair, so the animation does not undo the position.
   */
  positioner: "z-(--z-index-dropdown)",
  // Kenos mounts the content on open and unmounts it on close: fade in on mount.
  content:
    "bg-bg-default rounded-l3 [box-shadow:var(--shadows-lg)] flex flex-col gap-3 p-4 w-[344px] animate-[fadeIn_0.25s_ease-out]",
  view: "flex flex-col gap-3",
  viewControl: "flex gap-2 justify-between",
  navTrigger: iconButtonVariants({ variant: "ghost", size: "sm" }),
  viewTrigger: buttonVariants({ variant: "ghost", size: "sm" }),
  table: "w-full border-separate border-spacing-1 -m-1",
  tableHeaderRow: "*:text-fg-muted *:h-10 *:text-sm *:leading-5 *:font-semibold",
  /** Kenos' focusable day cell; its ring is drawn on the trigger inside. */
  tableCell: "group text-center outline-none",
  tableCellTrigger: iconButtonVariants({
    variant: "ghost",
    size: "sm",
    class: [
      "w-full",
      "group-focus-visible:outline-2 group-focus-visible:outline-solid group-focus-visible:outline-offset-2 group-focus-visible:outline-palette-default",
      // Days of the adjacent months: faded, as Park's (disabled) outside-range days.
      "data-outside-month:text-fg-disabled",
      // Park's in-range background wins over hover and selected (it comes later in Park's CSS),
      // but not over disabled + hover. Spelled out so it does not hang on rule order.
      "[&:is(:in-range,[data-in-range]):not(:is(:disabled,[data-disabled]):is(:hover,[data-hover]))]:bg-bg-muted",
      "today:before:text-palette-default today:before:absolute today:before:content-['−'] today:before:mt-6",
      "selected:before:text-palette-fg",
    ],
  }),
  /** Month and year cells. */
  cellTrigger: buttonVariants({ variant: "ghost", class: "w-full" }),
  cellGrid: "grid grid-cols-4 gap-1",
};

export type DatePickerClasses = typeof datePickerClasses;
