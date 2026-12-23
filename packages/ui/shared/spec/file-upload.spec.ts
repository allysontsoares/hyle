/** File upload — Park slot recipe `fileUpload` over Ark's `FileUpload`. */
import { defineSpec } from "./common";

export const fileUploadSpec = defineSpec({
  name: "file-upload",
  parkRecipe: "fileUpload",
  slots: [
    "root",
    "label",
    "dropzone",
    "itemGroup",
    "item",
    "itemPreview",
    "itemPreviewImage",
    "fileIcon",
    "itemName",
    "itemSizeText",
    "trigger",
    "itemDeleteTrigger",
  ],
  variants: {},
  defaultVariants: {},
  colorPalette: null,
  states: [],
});
