/**
 * Shared vocabulary of the component specs.
 *
 * A spec is the engine-agnostic contract of a component: its slots, variants, defaults,
 * color palette and the state attributes its styles react to. Panda and Tailwind
 * implementations consume the same spec; Kenos or Ark primitives must emit the states.
 *
 * Variants, slots and states come from Park UI's recipes (@park-ui/tailwind-plugin 0.20.1,
 * recipes at chakra-ui/park-ui@40f8451 plugins/panda/src/theme/recipes, which also give
 * the default variants). The token tests' fixture `park-recipes.css` holds those rules.
 */
import { SCALES } from "../tokens/scale-names";

/**
 * Component states and the selectors Park's recipes use for them. Implementations style
 * these selectors, so a primitive that sets the data attribute (or the native state) works.
 */
export const STATE_SELECTORS = {
  disabled: [":disabled", "[disabled]", "[data-disabled]"],
  focus: [":focus", "[data-focus]"],
  focusVisible: [":focus-visible", "[data-focus-visible]"],
  hover: [":hover", "[data-hover]"],
  selected: ["[aria-selected=true]", "[data-selected]"],
  highlighted: ["[data-highlighted]"],
  placeholderShown: [":placeholder-shown", "[data-placeholder-shown]"],
  open: ["[open]", "[data-state=open]"],
  closed: ["[data-state=closed]"],
  checked: [":checked", "[data-checked]", "[aria-checked=true]", "[data-state=checked]"],
  indeterminate: [
    ":indeterminate",
    "[data-indeterminate]",
    "[aria-checked=mixed]",
    "[data-state=indeterminate]",
  ],
  inRange: ["[data-in-range]"],
  today: ["[data-today]"],
  hidden: ["[hidden]"],
} as const;

export type StateName = keyof typeof STATE_SELECTORS;

/** Palettes a component can take: the two theme roles plus every Radix scale. */
export const COLOR_PALETTES = ["accent", "gray", ...SCALES.filter((s) => s !== "gray")] as const;

export type ColorPalette = (typeof COLOR_PALETTES)[number];

/** Another spec'd component rendered inside a slot, with fixed variants. */
export interface SlotComposition {
  component: string;
  variants: Readonly<Record<string, string>>;
}

export interface ComponentSpec {
  /** Component name, also its registry and folder name. */
  name: string;
  /** Park recipe class this spec follows, or `null` when Park has none. */
  parkRecipe: string | null;
  /** Slot names for multi-part components (Park/Ark naming). */
  slots?: readonly string[];
  variants: Readonly<Record<string, readonly string[]>>;
  defaultVariants: Readonly<Record<string, string>>;
  /** Palette the recipe sets on its root, or `null` when it sets none. */
  colorPalette: ColorPalette | null;
  /** Palettes set by variant classes (variant key → value → palette); a `colorPalette` prop overrides them. */
  variantPalettes?: Readonly<Record<string, Readonly<Record<string, ColorPalette>>>>;
  /** States the recipe styles. */
  states: readonly StateName[];
  /** Slots rendered with another component, as in Park's reference compositions. */
  composes?: Readonly<Record<string, SlotComposition>>;
}

/** Identity helper that keeps literal types while checking the spec shape. */
export function defineSpec<const T extends ComponentSpec>(spec: T): T {
  return spec;
}
