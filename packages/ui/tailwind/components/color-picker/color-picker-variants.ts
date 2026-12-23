/** Park UI's `colorPicker` slot recipe (Park UI, MIT) as Tailwind classes. */
import { inputVariants } from "../input/input-variants";
import { iconButtonVariants } from "../button/button-variants";

/** One class name per slot. */
export const colorPickerClasses = {
  root: "flex flex-col gap-1.5",
  label: "text-fg-default font-medium text-sm leading-5",
  control: "flex flex-row gap-2",
  content: [
    "bg-bg-default rounded-l3 [box-shadow:var(--shadows-lg)]",
    // Not in Park: the parts are spaced here (its demo uses a stack), and the text has a color.
    "text-fg-default flex flex-col gap-3 max-w-(--sizes-sm) p-4 z-(--z-index-dropdown)",
    "open:[animation:fadeIn_0.25s_ease-out]",
    "closed:[animation:fadeOut_0.2s_ease-out]",
    "[&[hidden]]:hidden",
  ].join(" "),
  row: [
    // Not in Park: eye dropper and sliders, then the fields, side by side.
    "items-center flex gap-3",
  ].join(" "),
  sliders: "flex flex-1 flex-col gap-2",
  area: "rounded-l2 h-36 overflow-hidden",
  areaBackground: "h-full",
  areaThumb: [
    "rounded-full [box-shadow:white_0px_0px_0px_2px,black_0px_0px_2px_1px] outline-none",
    "size-2.5",
    // Not in Park: a focus ring.
    "focus-visible:[outline:2px_solid]",
    "focus-visible:[outline-color:var(--colors-border-outline)]",
    "focus-visible:[outline-offset:2px]",
  ].join(" "),
  channelSlider: "rounded-l2",
  channelSliderTrack: "rounded-l2 h-3",
  channelSliderThumb: [
    "rounded-full [box-shadow:white_0px_0px_0px_2px,black_0px_0px_2px_1px] outline-none",
    "size-2.5 [transform:translate(-50%,-50%)]",
    // Not in Park: a focus ring.
    "focus-visible:[outline:2px_solid]",
    "focus-visible:[outline-color:var(--colors-border-outline)]",
    "focus-visible:[outline-offset:2px]",
  ].join(" "),
  transparencyGrid: "rounded-l2",
  swatchGroup: "bg-bg-default grid gap-2 [grid-template-columns:repeat(7,1fr)]",
  swatchTrigger: "rounded-l2 cursor-pointer w-fit",
  swatch: [
    "rounded-l2",
    "[box-shadow:0_0_0_1px_var(--colors-border-emphasized),0_0_0_2px_var(--colors-bg-default)_inset]",
    "size-6",
  ].join(" "),
  channelInput: inputVariants({}),
  alphaInput: inputVariants({ size: "sm", class: "w-20" }),
  hexInput: inputVariants({ size: "sm" }),
  trigger: iconButtonVariants({ variant: "outline" }),
  eyeDropperTrigger: iconButtonVariants({ variant: "outline", size: "xs" }),
};
