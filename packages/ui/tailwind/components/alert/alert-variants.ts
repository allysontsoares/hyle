/** Park UI's `alert` slot recipe (Park UI, MIT) as Tailwind classes. */

/** One class name per slot. */
export const alertClasses = {
  root: [
    "bg-bg-default",
    // Park leaves the color to the page, which may have it as the text's.
    "border-border-default rounded-l3 border flex gap-3 p-4 w-full",
  ].join(" "),
  icon: "text-fg-default shrink-0 size-5",
  content: "flex flex-col gap-1",
  title: "text-fg-default text-sm leading-5 font-semibold",
  description: "text-fg-muted text-sm leading-5",
};
