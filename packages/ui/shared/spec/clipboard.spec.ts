/** Clipboard — Park slot recipe `clipboard` over Ark's `Clipboard`, with Hylē's input and button. */
import { defineSpec } from "./common";

export const clipboardSpec = defineSpec({
  name: "clipboard",
  parkRecipe: "clipboard",
  slots: ["root", "label", "control", "input", "trigger", "indicator"],
  variants: {},
  defaultVariants: {},
  colorPalette: null,
  states: [],
  composes: {
    label: { component: "form-label", variants: {} },
    input: { component: "input", variants: {} },
    trigger: { component: "icon-button", variants: { variant: "outline" } },
  },
});

export const CLIPBOARD_SLOTS = clipboardSpec.slots;
export type ClipboardSlot = (typeof CLIPBOARD_SLOTS)[number];
