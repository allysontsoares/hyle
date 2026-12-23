/** Park UI's `radioGroup` slot recipe (Park UI, MIT) as tailwind-variants slots. */
import type { RadioGroupSize } from "../../../shared/spec/radio-group.spec";
import { tv } from "../utils/tv";

export type { RadioGroupSize };

export const radioGroupVariants = tv({
  slots: {
    root: [
      "palette-accent flex",
      "data-[orientation=vertical]:flex-col",
      "data-[orientation=horizontal]:flex-row",
    ],
    label: [
      // Not in Park: the form label's look.
      "text-fg-default text-sm leading-5 font-medium",
    ],
    item: ["items-center cursor-pointer flex", "disabled:cursor-not-allowed"],
    itemControl: [
      "bg-transparent border-border-default rounded-full border shrink-0",
      "duration-(--durations-normal) ease-default [transition-property:background]",
      "hover:bg-bg-subtle",
      "checked:bg-palette-default checked:border-palette-default",
      "checked:[outline-color:var(--colors-bg-default)] checked:[outline-style:solid]",
      "checked:hover:bg-palette-default",
      "disabled:border-border-disabled disabled:text-fg-disabled",
      "disabled:hover:bg-transparent",
      // Not in Park: a focus ring (the outline is the dot's), and disabled and invalid looks.
      "focus-visible:[box-shadow:0_0_0_2px_var(--colors-bg-default),0_0_0_4px_var(--colors-border-outline)]",
      "[&[data-disabled][data-state=checked]]:bg-palette-default",
      "[&[data-disabled][data-state=checked]]:opacity-40",
      "data-invalid:border-red-default",
    ],
    itemText: ["text-fg-default font-medium", "disabled:text-fg-disabled"],
  },
  variants: {
    size: {
      sm: {
        root: ["data-[orientation=vertical]:gap-3", "data-[orientation=horizontal]:gap-4"],
        item: "gap-2",
        itemText: "text-sm leading-5",
        itemControl: ["size-4", "checked:[outline-offset:-4px] checked:[outline-width:3px]"],
      },
      md: {
        root: ["data-[orientation=vertical]:gap-4", "data-[orientation=horizontal]:gap-6"],
        item: "gap-3",
        itemText: "text-md leading-6",
        itemControl: ["size-5", "checked:[outline-offset:-5px] checked:[outline-width:4px]"],
      },
      lg: {
        root: ["data-[orientation=vertical]:gap-5", "data-[orientation=horizontal]:gap-8"],
        item: "gap-4",
        itemText: "text-lg leading-7",
        itemControl: ["size-6", "checked:[outline-offset:-6px] checked:[outline-width:5px]"],
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function radioGroupClasses(props: { size?: RadioGroupSize | undefined } = {}) {
  const s = radioGroupVariants(props);
  return {
    root: s.root(),
    label: s.label(),
    item: s.item(),
    itemControl: s.itemControl(),
    itemText: s.itemText(),
  };
}
