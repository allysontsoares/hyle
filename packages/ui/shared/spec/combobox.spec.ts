/**
 * Combobox — Park slot recipe `combobox`; primitive `@kenos-ui/react-combobox`.
 * Kenos has no Control or Group parts: those slots are plain elements in the implementation.
 * Compositions from Park's demo.
 */
import { defineSpec } from "./common";

export const comboboxSpec = defineSpec({
  name: "combobox",
  parkRecipe: "combobox",
  slots: [
    "root",
    "label",
    "control",
    "input",
    "trigger",
    "clearTrigger",
    "positioner",
    "content",
    "list",
    "itemGroup",
    "itemGroupLabel",
    "item",
    "itemText",
    "itemIndicator",
    "empty",
  ],
  variants: { size: ["sm", "md", "lg"] },
  defaultVariants: { size: "md" },
  colorPalette: "accent",
  states: ["disabled", "focusVisible", "hover", "highlighted", "open", "closed", "hidden"],
  composes: {
    input: { component: "input", variants: {} },
    trigger: { component: "icon-button", variants: { variant: "link", size: "xs" } },
  },
});

export const COMBOBOX_SIZES = comboboxSpec.variants.size;
export type ComboboxSize = (typeof COMBOBOX_SIZES)[number];

export interface ComboboxSpecProps {
  size?: ComboboxSize;
  disabled?: boolean;
}
