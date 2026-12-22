/** Avatar — Park slot recipe `avatar` over Ark's `Avatar`. */
import { defineSpec } from "./common";

export const avatarSpec = defineSpec({
  name: "avatar",
  parkRecipe: "avatar",
  slots: ["root", "image", "fallback"],
  variants: { size: ["xs", "sm", "md", "lg", "xl", "2xl"] },
  defaultVariants: { size: "md" },
  colorPalette: null,
  states: ["hidden"],
});

export const AVATAR_SIZES = avatarSpec.variants.size;
export type AvatarSize = (typeof AVATAR_SIZES)[number];
