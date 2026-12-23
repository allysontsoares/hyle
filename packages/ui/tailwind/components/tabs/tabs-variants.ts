/**
 * Park UI's `tabs` slot recipe (Park UI, MIT) as tailwind-variants slots. Its CSS leaves out the
 * trigger's height and padding (compound variants): here they follow the button's scale.
 */
import type { TabsVariant, TabsSize } from "../../../shared/spec/tabs.spec";
import { tv } from "../utils/tv";

export type { TabsVariant, TabsSize };

export const tabsVariants = tv({
  slots: {
    root: [
      "palette-accent flex w-full",
      "data-[orientation=horizontal]:flex-col",
      "data-[orientation=vertical]:flex-row",
    ],
    list: [
      "flex shrink-0 overflow-auto relative [scrollbar-width:none]",
      "[&::-webkit-scrollbar]:hidden",
      "data-[orientation=horizontal]:flex-row",
      "data-[orientation=vertical]:flex-col",
    ],
    trigger: [
      "items-center text-fg-muted cursor-pointer inline-flex shrink-0 font-semibold gap-2",
      "justify-center outline-none duration-(--durations-normal) ease-default",
      "[transition-property:color,background,border-color] whitespace-nowrap z-1",
      "data-[orientation=vertical]:justify-start",
      "hover:text-fg-muted",
      "selected:text-fg-default",
      "selected:hover:text-fg-default",
      "disabled:text-fg-disabled disabled:cursor-not-allowed",
      "disabled:hover:text-fg-disabled",
      // Not in Park: a focus ring.
      "focus-visible:[outline:2px_solid]",
      "focus-visible:[outline-color:var(--colors-border-outline)]",
      "focus-visible:[outline-offset:-2px]",
    ],
    content: "outline-none",
    indicator: "",
  },
  variants: {
    variant: {
      enclosed: {
        list: [
          "bg-gray-a2 border-border-subtle rounded-l3 border px-1",
          "dark:bg-bg-canvas",
          "data-[orientation=horizontal]:items-center",
          "data-[orientation=vertical]:h-fit data-[orientation=vertical]:py-1",
        ],
        content: ["data-[orientation=horizontal]:pt-4", "data-[orientation=vertical]:ps-4"],
        indicator: [
          "bg-bg-default rounded-l2 [box-shadow:var(--shadows-xs)] h-[var(--height)]",
          "w-[var(--width)]",
          "dark:bg-bg-subtle",
        ],
      },
      line: {
        list: [
          "data-[orientation=horizontal]:[box-shadow:0_-1px_0_0_inset_var(--colors-border-default)]",
          "data-[orientation=horizontal]:gap-4",
          "data-[orientation=vertical]:[box-shadow:1px_0_0_0_inset_var(--colors-border-default)]",
          "data-[orientation=vertical]:gap-1",
        ],
        trigger: ["data-[orientation=horizontal]:pb-2.5", "data-[orientation=vertical]:px-3"],
        content: ["data-[orientation=horizontal]:pt-4", "data-[orientation=vertical]:ps-4"],
        indicator: [
          "bg-palette-default",
          "data-[orientation=horizontal]:bottom-0 data-[orientation=horizontal]:h-[2px]",
          "data-[orientation=horizontal]:w-[var(--width)]",
          "data-[orientation=vertical]:h-[var(--height)] data-[orientation=vertical]:left-0",
          "data-[orientation=vertical]:w-[2px]",
        ],
      },
      outline: {
        list: ["data-[orientation=horizontal]:mb-[-1px]", "data-[orientation=vertical]:mr-[-1px]"],
        trigger: [
          "border-transparent border",
          "data-[orientation=horizontal]:rounded-t-l2",
          "data-[orientation=vertical]:[border-top-left-radius:var(--radii-l2)]",
          "data-[orientation=vertical]:[border-bottom-left-radius:var(--radii-l2)]",
          "selected:bg-bg-default selected:border-border-subtle",
          "selected:data-[orientation=horizontal]:border-b-transparent",
          "selected:data-[orientation=vertical]:border-r-transparent",
        ],
        content: "bg-bg-default border-border-subtle border p-4 w-full",
      },
    },
    size: {
      sm: { trigger: ["text-sm leading-5", "[&_svg]:size-4"] },
      md: { trigger: ["text-sm leading-5", "[&_svg]:size-5"] },
      lg: { trigger: ["text-md leading-6", "[&_svg]:size-5"] },
    },
  },
  compoundVariants: [
    { variant: "line", size: "sm", class: { trigger: "h-9 px-1" } },
    { variant: "line", size: "md", class: { trigger: "h-10 px-1" } },
    { variant: "line", size: "lg", class: { trigger: "h-11 px-1" } },
    { variant: "enclosed", size: "sm", class: { trigger: "h-8 px-3" } },
    { variant: "enclosed", size: "md", class: { trigger: "h-9 px-3.5" } },
    { variant: "enclosed", size: "lg", class: { trigger: "h-10 px-4" } },
    { variant: "outline", size: "sm", class: { trigger: "h-9 px-3.5" } },
    { variant: "outline", size: "md", class: { trigger: "h-10 px-4" } },
    { variant: "outline", size: "lg", class: { trigger: "h-11 px-4.5" } },
    { variant: "enclosed", class: { list: "data-[orientation=horizontal]:py-1" } },
  ],
  defaultVariants: { variant: "line", size: "md" },
});

/** One class name per slot. */
export function tabsClasses(
  props: { variant?: TabsVariant | undefined; size?: TabsSize | undefined } = {},
) {
  const s = tabsVariants(props);
  return {
    root: s.root(),
    list: s.list(),
    trigger: s.trigger(),
    content: s.content(),
    indicator: s.indicator(),
  };
}
