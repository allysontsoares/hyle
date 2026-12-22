/** Park UI's `avatar` slot recipe (Park UI, MIT) as a Panda atomic slot recipe. */
import { sva } from "../../styled-system/css";

import type { AvatarSize } from "../../../shared/spec/avatar.spec";

export type { AvatarSize };

export const avatarRecipe = sva({
  slots: ["root", "image", "fallback"],
  base: {
    root: { borderRadius: "full", flexShrink: "0" },
    // Rounded here: Park rounds only the box around it, so a square picture stays square.
    image: { borderRadius: "full", objectFit: "cover" },
    fallback: {
      alignItems: "center",
      background: "bg.subtle",
      // Park leaves the color to the page, which may have it as the text's.
      borderColor: "border.default",
      borderRadius: "full",
      borderWidth: "1px",
      color: "fg.default",
      display: "flex",
      fontWeight: "semibold",
      height: "inherit",
      justifyContent: "center",
      "&[hidden]": { display: "none" },
    },
  },
  variants: {
    size: {
      xs: {
        root: { height: "8", width: "8" },
        image: { height: "8", width: "8" },
        fallback: { fontSize: "xs", lineHeight: "1.125rem", "& svg": { width: "4", height: "4" } },
      },
      sm: {
        root: { height: "9", width: "9" },
        image: { height: "9", width: "9" },
        fallback: { fontSize: "sm", lineHeight: "1.25rem", "& svg": { width: "4", height: "4" } },
      },
      md: {
        root: { height: "10", width: "10" },
        image: { height: "10", width: "10" },
        fallback: { fontSize: "md", lineHeight: "1.5rem", "& svg": { width: "5", height: "5" } },
      },
      lg: {
        root: { height: "11", width: "11" },
        image: { height: "11", width: "11" },
        fallback: { fontSize: "lg", lineHeight: "1.75rem", "& svg": { width: "6", height: "6" } },
      },
      xl: {
        root: { height: "12", width: "12" },
        image: { height: "12", width: "12" },
        fallback: { fontSize: "xl", lineHeight: "1.875rem", "& svg": { width: "7", height: "7" } },
      },
      "2xl": {
        root: { height: "16", width: "16" },
        image: { height: "16", width: "16" },
        fallback: { fontSize: "2xl", lineHeight: "2rem", "& svg": { width: "8", height: "8" } },
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function avatarClasses(props: { size?: AvatarSize | undefined } = {}) {
  return avatarRecipe(props);
}
