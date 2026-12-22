/** Park UI's `avatar` slot recipe (Park UI, MIT) as tailwind-variants slots. */
import type { AvatarSize } from "../../../shared/spec/avatar.spec";
import { tv } from "../utils/tv";

export type { AvatarSize };

export const avatarVariants = tv({
  slots: {
    root: "rounded-full shrink-0",
    // Rounded here: Park rounds only the box around it, so a square picture stays square.
    image: "rounded-full object-cover",
    fallback: [
      "flex items-center justify-center h-[inherit] rounded-full border",
      // Park leaves the color to the page, which may have it as the text's.
      "border-border-default",
      "bg-bg-subtle text-fg-default font-semibold [&[hidden]]:hidden",
    ],
  },
  variants: {
    size: {
      xs: {
        root: "size-8",
        image: "size-8",
        fallback: "text-xs leading-[1.125rem] [&_svg]:size-4",
      },
      sm: { root: "size-9", image: "size-9", fallback: "text-sm leading-[1.25rem] [&_svg]:size-4" },
      md: {
        root: "size-10",
        image: "size-10",
        fallback: "text-md leading-[1.5rem] [&_svg]:size-5",
      },
      lg: {
        root: "size-11",
        image: "size-11",
        fallback: "text-lg leading-[1.75rem] [&_svg]:size-6",
      },
      xl: {
        root: "size-12",
        image: "size-12",
        fallback: "text-xl leading-[1.875rem] [&_svg]:size-7",
      },
      "2xl": {
        root: "size-16",
        image: "size-16",
        fallback: "text-2xl leading-[2rem] [&_svg]:size-8",
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function avatarClasses(props: { size?: AvatarSize | undefined } = {}) {
  const s = avatarVariants(props);
  return { root: s.root(), image: s.image(), fallback: s.fallback() };
}
