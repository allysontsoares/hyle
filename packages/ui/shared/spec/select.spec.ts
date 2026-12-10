/**
 * Select — Park slot recipe `select`; primitive `@kenos-ui/react-select`. Slot names follow
 * Park/Ark; Kenos parts map onto them (Value → valueText, Icon → indicator, Group → itemGroup,
 * GroupLabel → itemGroupLabel).
 */
import { defineSpec } from "./common";

export const selectSpec = defineSpec({
  name: "select",
  parkRecipe: "select",
  slots: [
    "root",
    "label",
    "trigger",
    "valueText",
    "indicator",
    "clearTrigger",
    "positioner",
    "content",
    "list",
    "itemGroup",
    "itemGroupLabel",
    "item",
    "itemText",
    "itemIndicator",
  ],
  variants: { variant: ["outline", "ghost"], size: ["sm", "md", "lg"] },
  defaultVariants: { variant: "outline", size: "md" },
  colorPalette: "accent",
  states: [
    "disabled",
    "focus",
    "focusVisible",
    "hover",
    "placeholderShown",
    "selected",
    "highlighted",
    "open",
    "closed",
    "hidden",
  ],
});

export const SELECT_VARIANTS = selectSpec.variants.variant;
export const SELECT_SIZES = selectSpec.variants.size;
export type SelectVariant = (typeof SELECT_VARIANTS)[number];
export type SelectSize = (typeof SELECT_SIZES)[number];

export interface SelectSpecProps {
  variant?: SelectVariant;
  size?: SelectSize;
  disabled?: boolean;
}
