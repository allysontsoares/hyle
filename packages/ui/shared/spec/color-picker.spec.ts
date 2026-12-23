/** Color picker — Park slot recipe `colorPicker` over Ark's `ColorPicker`. */
import { defineSpec } from "./common";

export const colorPickerSpec = defineSpec({
  name: "color-picker",
  parkRecipe: "colorPicker",
  slots: [
    "root",
    "label",
    "control",
    "content",
    "row",
    "sliders",
    "area",
    "areaBackground",
    "areaThumb",
    "channelSlider",
    "channelSliderTrack",
    "channelSliderThumb",
    "transparencyGrid",
    "swatchGroup",
    "swatchTrigger",
    "swatch",
    "channelInput",
    "alphaInput",
    "hexInput",
    "trigger",
    "eyeDropperTrigger",
  ],
  variants: {},
  defaultVariants: {},
  colorPalette: null,
  states: ["open", "closed", "hidden"],
});
