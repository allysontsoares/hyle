/** Tree view — Park slot recipe `treeView` over Ark's `TreeView`. */
import { defineSpec } from "./common";

export const treeViewSpec = defineSpec({
  name: "tree-view",
  parkRecipe: "treeView",
  slots: [
    "root",
    "label",
    "tree",
    "branch",
    "branchControl",
    "branchIndicator",
    "branchText",
    "branchContent",
    "item",
    "itemText",
  ],
  variants: {},
  defaultVariants: {},
  colorPalette: null,
  states: ["selected", "hover", "open"],
});
