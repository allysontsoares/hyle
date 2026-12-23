/** Park UI's `skeleton` recipe (Park UI, MIT) as Tailwind classes. */

/** One class name per slot. */
export const skeletonClasses = {
  self: [
    "animate-skeleton-pulse [background-clip:padding-box] bg-gray-a4 rounded-l3",
    "text-transparent cursor-default pointer-events-none select-none",
    "[&::before,&::after,&_*]:invisible",
  ].join(" "),
};
