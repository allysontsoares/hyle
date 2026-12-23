/** Scale names only: components import them without pulling the color values in. */
export const RADIX_SCALES = [
  "amber",
  "blue",
  "bronze",
  "brown",
  "crimson",
  "cyan",
  "gold",
  "grass",
  "gray",
  "green",
  "indigo",
  "iris",
  "jade",
  "lime",
  "mauve",
  "mint",
  "olive",
  "orange",
  "pink",
  "plum",
  "purple",
  "red",
  "ruby",
  "sage",
  "sand",
  "sky",
  "slate",
  "teal",
  "tomato",
  "violet",
  "yellow",
] as const;

export type RadixScale = (typeof RADIX_SCALES)[number];

/** Every scale Park UI exposes: the Radix ones plus `neutral` (alias of Radix `gray`). */
export const SCALES = [...RADIX_SCALES, "neutral"] as const;

export type Scale = (typeof SCALES)[number];
