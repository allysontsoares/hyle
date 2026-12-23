/** Tags input — Park slot recipe `tagsInput` over Ark's `TagsInput`. */
import { defineSpec } from "./common";

export const tagsInputSpec = defineSpec({
  name: "tags-input",
  parkRecipe: "tagsInput",
  slots: ["root", "label", "control", "input", "itemPreview", "itemDeleteTrigger", "itemInput"],
  variants: { size: ["md"] },
  defaultVariants: { size: "md" },
  colorPalette: "accent",
  states: ["highlighted", "hidden"],
});
export const TAGS_INPUT_SIZES = tagsInputSpec.variants.size;
export type TagsInputSize = (typeof TAGS_INPUT_SIZES)[number];
