/** Park UI's `switchRecipe` slot recipe (Park UI, MIT) as tailwind-variants slots. */
import type { SwitchSize } from "../../../shared/spec/switch.spec";
import { tv } from "../utils/tv";

export type { SwitchSize };

export const switchVariants = tv({
  slots: {
    root: "palette-accent items-center flex relative",
    control: [
      "items-center bg-bg-emphasized rounded-full cursor-pointer inline-flex shrink-0",
      "duration-(--durations-normal) ease-default [transition-property:background]",
      "checked:bg-palette-default",
      // Not in Park: focus, disabled and invalid looks.
      "focus-visible:[outline:2px_solid]",
      "focus-visible:[outline-color:var(--colors-border-outline)]",
      "focus-visible:[outline-offset:2px]",
      "disabled:cursor-not-allowed disabled:opacity-40",
      "data-invalid:[outline:2px_solid] data-invalid:[outline-color:var(--colors-red-default)]",
      "data-invalid:[outline-offset:2px]",
    ],
    thumb: [
      "bg-bg-default rounded-full [box-shadow:var(--shadows-xs)] duration-(--durations-normal)",
      "ease-default [transition-property:transform,background]",
      "checked:[transform:translateX(100%)]",
      "checked:dark:bg-palette-fg",
    ],
    label: ["text-fg-default font-medium", "disabled:text-fg-disabled"],
  },
  variants: {
    size: {
      sm: { root: "gap-2", label: "text-sm leading-5", control: "p-0.5 w-7", thumb: "size-3" },
      md: { root: "gap-3", label: "text-md leading-6", control: "p-0.5 w-9", thumb: "size-4" },
      lg: { root: "gap-4", label: "text-lg leading-7", control: "p-0.5 w-11", thumb: "size-5" },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function switchClasses(props: { size?: SwitchSize | undefined } = {}) {
  const s = switchVariants(props);
  return { root: s.root(), control: s.control(), thumb: s.thumb(), label: s.label() };
}
