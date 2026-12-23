/** Park UI's `treeView` slot recipe (Park UI, MIT) as Tailwind classes. */

/** One class name per slot. */
export const treeViewClasses = {
  root: "w-full",
  label: [
    // Not in Park: the form label's look.
    "text-fg-default text-sm leading-5 block font-medium mb-1.5",
  ].join(" "),
  tree: "flex flex-col gap-3",
  branch: [
    "[&[data-depth='1']>[data-part='branch-content']::before]:bg-border-default",
    "[&[data-depth='1']>[data-part='branch-content']::before]:content-['']",
    "[&[data-depth='1']>[data-part='branch-content']::before]:h-full",
    "[&[data-depth='1']>[data-part='branch-content']::before]:left-3",
    "[&[data-depth='1']>[data-part='branch-content']::before]:absolute",
    "[&[data-depth='1']>[data-part='branch-content']::before]:w-[1px]",
    "[&[data-depth='1']>[data-part='branch-content']::before]:z-1",
  ].join(" "),
  branchControl: [
    "items-center rounded-l2 text-fg-muted cursor-pointer flex text-sm leading-5 font-medium",
    "gap-1.5 py-1.5 ps-[calc((var(--depth)_-_1)_*_22px)] duration-(--durations-normal)",
    "ease-default [transition-property:background,color]",
    "[&[data-depth='1']]:ps-1",
    "[&[data-depth='1']>[data-part='branch-text']]:text-fg-default",
    "[&[data-depth='1']>[data-part='branch-text']]:font-semibold",
    "hover:bg-gray-a2 hover:text-fg-default",
    // Not in Park: focus and disabled looks.
    "focus-visible:[outline:2px_solid]",
    "focus-visible:[outline-color:var(--colors-border-outline)]",
    "focus-visible:[outline-offset:-2px]",
    "disabled:cursor-not-allowed disabled:opacity-40",
  ].join(" "),
  branchIndicator: [
    "text-accent-default [transform-origin:center] duration-(--durations-normal) ease-default",
    "[transition-property:transform]",
    "open:[transform:rotate(90deg)]",
    "[&_svg]:text-md [&_svg]:size-4",
  ].join(" "),
  branchText: "",
  branchContent: [
    "relative",
    // Not in Park: opens and closes smoothly.
    "overflow-hidden",
    "open:animate-collapse-in",
    "closed:animate-collapse-out",
  ].join(" "),
  item: [
    "rounded-l2 text-fg-muted cursor-pointer text-sm leading-5 font-medium py-1.5",
    "ps-[calc(((var(--depth)_-_1)_*_22px)_+_22px)] relative duration-(--durations-normal)",
    "ease-default [transition-property:background,color]",
    "[&[data-depth='1']]:font-semibold [&[data-depth='1']]:ps-6",
    "[&[data-depth='1']:not([data-selected])]:text-fg-default",
    "hover:bg-gray-a2 hover:text-fg-default",
    "selected:bg-accent-a2 selected:text-accent-text",
    "selected:hover:bg-accent-a2 selected:hover:text-accent-text",
    "selected:before:bg-accent-default selected:before:content-[''] selected:before:h-full",
    "selected:before:left-3 selected:before:absolute selected:before:top-0",
    "selected:before:w-[2px] selected:before:z-1",
    "[&[data-depth='1'][data-selected]::before]:bg-transparent",
    // Not in Park: focus and disabled looks.
    "focus-visible:[outline:2px_solid]",
    "focus-visible:[outline-color:var(--colors-border-outline)]",
    "focus-visible:[outline-offset:-2px]",
    "disabled:cursor-not-allowed disabled:opacity-40",
  ].join(" "),
  itemText: "",
};
