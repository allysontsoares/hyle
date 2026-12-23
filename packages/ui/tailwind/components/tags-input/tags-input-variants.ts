/** Park UI's `tagsInput` slot recipe (Park UI, MIT) as tailwind-variants slots. */
import type { TagsInputSize } from "../../../shared/spec/tags-input.spec";
import { tv } from "../utils/tv";

export type { TagsInputSize };

export const tagsInputVariants = tv({
  slots: {
    root: "palette-accent flex flex-col gap-1.5 w-full",
    label: "text-fg-default font-medium text-sm leading-5",
    control: [
      "items-center border-border-default rounded-l2 border flex flex-wrap [outline:0]",
      "duration-(--durations-normal) ease-default [transition-property:border-color,box-shadow]",
      "[&:focus-within]:border-palette-default",
      "[&:focus-within]:[box-shadow:0_0_0_1px_var(--colors-color-palette-default)]",
      // Not in Park: disabled and invalid looks.
      "disabled:cursor-not-allowed disabled:opacity-40",
      "data-invalid:palette-red data-invalid:border-palette-default",
    ],
    input: "bg-transparent text-fg-default flex-1 min-w-20 outline-none",
    itemPreview: [
      "items-center border-border-default rounded-l1 border text-fg-default inline-flex",
      "font-medium",
      "highlighted:border-palette-default",
      "highlighted:[box-shadow:0_0_0_1px_var(--colors-color-palette-default)]",
      "[&[hidden]]:hidden",
    ],
    itemDeleteTrigger: [
      // Not in Park, which uses a button as tall as the tag's field.
      "rounded-l1 text-fg-muted cursor-pointer",
      "[&_svg]:size-3.5",
      "hover:text-fg-default",
      "disabled:cursor-not-allowed",
    ],
    itemInput: "bg-transparent text-fg-default outline-none",
  },
  variants: {
    size: {
      md: {
        root: "gap-1.5",
        control: "text-md gap-1.5 min-w-10 py-[7px] px-3",
        itemPreview: "text-sm leading-5 gap-1 h-6 pe-1 ps-2",
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function tagsInputClasses(props: { size?: TagsInputSize | undefined } = {}) {
  const s = tagsInputVariants(props);
  return {
    root: s.root(),
    label: s.label(),
    control: s.control(),
    input: s.input(),
    itemPreview: s.itemPreview(),
    itemDeleteTrigger: s.itemDeleteTrigger(),
    itemInput: s.itemInput(),
  };
}
