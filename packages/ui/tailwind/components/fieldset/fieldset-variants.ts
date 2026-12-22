/** Fieldset styles for Tailwind. Park UI has no recipe for it: the look comes from the tokens. */

/** One class name per slot. */
export const fieldsetClasses = {
  root: "flex flex-col gap-4 min-w-0 w-full",
  // Browsers lay a legend out apart, outside the gap: the margin stands in for it.
  legend:
    "text-fg-default text-lg leading-7 font-semibold mb-4 [&:has(+[data-part=helper-text])]:mb-0 disabled:text-fg-disabled",
  helperText: "text-fg-muted text-sm leading-5",
  errorText: "text-red-text text-sm leading-5",
};
