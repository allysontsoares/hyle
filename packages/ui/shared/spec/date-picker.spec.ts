/**
 * Date picker — Park slot recipe `datePicker`; primitive `@kenos-ui/react-datepicker`.
 * Slot names follow Park/Ark (Kenos Grid → table, WeekDay → tableHeader, Day → tableCellTrigger).
 *
 * Compositions from Park's demo, except the day cell size: Park's demo leaves it at `md`;
 * Hylē uses `sm`, as in the reference app (weblaudos).
 */
import { defineSpec } from "./common";

export const datePickerSpec = defineSpec({
  name: "date-picker",
  parkRecipe: "datePicker",
  slots: [
    "root",
    "label",
    "control",
    "input",
    "trigger",
    "positioner",
    "content",
    "view",
    "viewControl",
    "prevTrigger",
    "viewTrigger",
    "rangeText",
    "nextTrigger",
    "table",
    "tableHead",
    "tableRow",
    "tableHeader",
    "tableBody",
    "tableCell",
    "tableCellTrigger",
  ],
  variants: {},
  defaultVariants: {},
  colorPalette: "accent",
  states: ["selected", "inRange", "today", "open", "closed", "hidden"],
  composes: {
    input: { component: "input", variants: {} },
    trigger: { component: "icon-button", variants: { variant: "outline" } },
    prevTrigger: { component: "icon-button", variants: { variant: "ghost", size: "sm" } },
    viewTrigger: { component: "button", variants: { variant: "ghost", size: "sm" } },
    nextTrigger: { component: "icon-button", variants: { variant: "ghost", size: "sm" } },
    /** Day view; month and year views use `button` ghost. */
    tableCellTrigger: { component: "icon-button", variants: { variant: "ghost", size: "sm" } },
  },
});

export const DATE_PICKER_SLOTS = datePickerSpec.slots;
export type DatePickerSlot = (typeof DATE_PICKER_SLOTS)[number];
