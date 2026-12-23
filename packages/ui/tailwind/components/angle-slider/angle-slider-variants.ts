/** Angle slider styles for Tailwind. Park UI has no recipe for it: the look comes from the tokens. */

/** One class name per slot. */
export const angleSliderClasses = {
  root: "palette-accent data-invalid:palette-red flex flex-col items-center gap-3 w-fit",
  label: "text-fg-default text-sm leading-5 font-medium",
  /** The ring: filled from the top to the angle, with a round start. The thumb covers the end. */
  control: [
    "relative size-32 rounded-full cursor-pointer data-readonly:cursor-default",
    "disabled:cursor-not-allowed disabled:opacity-40",
    "[--fill:var(--colors-color-palette-default)] [--track:var(--colors-bg-emphasized)]",
    "[--arc:var(--fill)_var(--angle),var(--track)_0]",
    "rtl:[--arc:var(--track)_var(--angle),var(--fill)_0]",
    "before:content-[''] before:absolute before:inset-0 before:rounded-full",
    "before:[background:radial-gradient(circle_at_50%_6px,var(--fill)_5.5px,transparent_6px),conic-gradient(var(--arc))]",
    "before:[mask:radial-gradient(farthest-side,transparent_calc(100%-12.5px),black_calc(100%-12px))]",
  ].join(" "),
  /** A radius that Ark rotates; only the dot at its tip shows. The control takes the pointer. */
  thumb: [
    "absolute top-0 left-[calc(50%-10px)] h-full w-5 outline-none pointer-events-none",
    "before:content-[''] before:absolute before:-top-1 before:left-0 before:size-5",
    "before:rounded-full before:bg-bg-default before:border-2 before:border-palette-default",
    "before:[box-shadow:var(--shadows-sm)]",
    "focus-visible:before:[outline:2px_solid_var(--colors-border-outline)]",
    "focus-visible:before:outline-offset-2",
  ].join(" "),
  markerGroup: "absolute inset-0 pointer-events-none",
  marker: [
    "absolute top-0 left-[calc(50%-0.5px)] h-full w-px",
    "before:content-[''] before:absolute before:top-4 before:left-0 before:h-1.5 before:w-px",
    "before:bg-border-default",
  ].join(" "),
  valueText: [
    "absolute inset-0 flex items-center justify-center pointer-events-none",
    "text-fg-default text-2xl leading-8 font-semibold tabular-nums",
  ].join(" "),
};
