/** Angle slider styles for Tailwind. Park UI has no recipe for it: the look comes from the tokens. */

/** One class name per slot. */
export const angleSliderClasses = {
  root: "palette-accent flex flex-col items-center gap-1.5 w-fit",
  label: "text-fg-default text-sm leading-5 font-medium",
  control: [
    "relative size-24 rounded-full border border-border-default cursor-pointer",
    "data-invalid:border-red-default data-readonly:cursor-default",
    "disabled:cursor-not-allowed disabled:opacity-40",
  ].join(" "),
  /** A radius that Ark rotates; only the dot at its tip shows. The control takes the pointer. */
  thumb: [
    "absolute top-0 left-[calc(50%-6px)] h-full w-3 outline-none pointer-events-none",
    "before:content-[''] before:absolute before:top-3 before:left-0 before:size-3",
    "before:rounded-full before:bg-palette-default",
    "focus-visible:before:[outline:2px_solid_var(--colors-border-outline)]",
    "focus-visible:before:outline-offset-2",
  ].join(" "),
  markerGroup: "absolute inset-0 pointer-events-none",
  marker: [
    "absolute top-0 left-[calc(50%-0.5px)] h-full w-px",
    "before:content-[''] before:absolute before:top-1 before:left-0 before:h-1 before:w-px",
    "before:bg-border-default",
  ].join(" "),
  valueText: [
    "absolute inset-0 flex items-center justify-center pointer-events-none",
    "text-fg-default text-sm leading-5 font-medium tabular-nums",
  ].join(" "),
};
