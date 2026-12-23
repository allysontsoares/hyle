/** Park UI's `tooltip` slot recipe (Park UI, MIT) as Tailwind classes. */

/** One class name per slot. */
export const tooltipClasses = {
  content: [
    "bg-gray-a12 rounded-l2 [box-shadow:var(--shadows-sm)] text-bg-default text-xs",
    "font-semibold leading-[1.125rem] max-w-(--sizes-2xs) py-2 px-3",
    // Not in Park: above dialogs and popovers.
    "z-(--z-index-tooltip)",
    "open:[animation:fadeIn_0.25s_ease-out]",
    "closed:[animation:fadeOut_0.2s_ease-out]",
  ].join(" "),
};
