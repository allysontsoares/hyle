/** Park UI's `checkbox` slot recipe (Park UI, MIT) as tailwind-variants slots. */
import type { CheckboxSize } from "../../../shared/spec/checkbox.spec";
import { tv } from "../utils/tv";

export type { CheckboxSize };

export const checkboxVariants = tv({
  slots: {
    root: "palette-accent flex items-center",
    control: [
      "text-palette-fg cursor-pointer flex items-center justify-center shrink-0",
      "border-border-default border duration-(--durations-normal) ease-default",
      "[transition-property:border-color,background]",
      "hover:bg-bg-subtle",
      "checked:bg-palette-default checked:border-palette-default",
      "checked:hover:bg-palette-default",
      "indeterminate:bg-palette-default indeterminate:border-palette-default",
      "indeterminate:hover:bg-palette-default",
      // The hidden input, right after the control, takes the focus.
      "[&:has(+_:focus-visible)]:[outline:2px_solid]",
      "[&:has(+_:focus-visible)]:[outline-color:var(--colors-border-outline)]",
      "[&:has(+_:focus-visible)]:[outline-offset:2px]",
      "[&:has(+_:focus-visible)]:checked:[outline-color:var(--colors-color-palette-default)]",
      // Not in Park: disabled and invalid looks.
      "disabled:cursor-not-allowed disabled:opacity-40",
      "data-invalid:border-red-default",
    ],
    label: ["text-fg-default font-medium", "disabled:text-fg-disabled"],
  },
  variants: {
    size: {
      sm: {
        root: "gap-2",
        label: "text-sm leading-5",
        control: ["size-4 rounded-l1", "[&_svg]:size-3"],
      },
      md: {
        root: "gap-3",
        label: "text-md leading-6",
        control: ["size-5 rounded-l1", "[&_svg]:size-3.5"],
      },
      lg: {
        root: "gap-4",
        label: "text-lg leading-7",
        control: ["size-6 rounded-l1", "[&_svg]:size-4"],
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function checkboxClasses(props: { size?: CheckboxSize | undefined } = {}) {
  const s = checkboxVariants(props);
  return { root: s.root(), control: s.control(), label: s.label() };
}
