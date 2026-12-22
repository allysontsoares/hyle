/**
 * Menu — Park slot recipe `menu` on Ark's `Menu`, plus branches that expand in place instead of
 * opening a flyout. Park's `triggerItem` styles the row that opens a branch. `optionItem` looks
 * like `item`; there are no checkbox or radio items yet.
 */
import { defineSpec } from "./common";

export const menuSpec = defineSpec({
  name: "menu",
  parkRecipe: "menu",
  slots: [
    "trigger",
    "positioner",
    "content",
    "list",
    "item",
    "optionItem",
    "itemGroup",
    "itemGroupLabel",
    "separator",
    "branch",
    "triggerItem",
    "groupTriggerItem",
    "branchIndicator",
    "branchContent",
    "branchList",
  ],
  variants: { size: ["xs", "sm", "md", "lg"] },
  defaultVariants: { size: "md" },
  colorPalette: null,
  states: ["hover", "highlighted", "open", "closed", "hidden"],
  composes: { trigger: { component: "button", variants: {} } },
});

export const MENU_SIZES = menuSpec.variants.size;
export type MenuSize = (typeof MENU_SIZES)[number];
