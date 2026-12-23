/** Park UI's `fileUpload` slot recipe (Park UI, MIT) as Panda atomic styles. */
import { css } from "../../styled-system/css";

import { buttonRecipe, iconButtonRecipe } from "../button/button-recipe";

/** One class name per slot. */
export const fileUploadClasses = {
  root: css({ display: "flex", flexDirection: "column", gap: "4", width: "100%" }),
  label: css({
    // Not in Park, which relies on the page for the color.
    color: "fg.default",
    fontSize: "sm",
    lineHeight: "1.25rem",
    fontWeight: "medium",
  }),
  dropzone: css({
    alignItems: "center",
    background: "bg.default",
    // Park leaves the color to the page, which may have it as the text's.
    borderColor: "border.default",
    borderRadius: "l3",
    borderWidth: "1px",
    color: "fg.default",
    display: "flex",
    flexDirection: "column",
    gap: "3",
    justifyContent: "center",
    minHeight: "xs",
    paddingBlock: "4",
    paddingInline: "6",
    // Not in Park: looks while a file is over it, disabled and invalid.
    "&[data-dragging]": { background: "accent.a2", borderColor: "accent.default" },
    _disabled: { cursor: "not-allowed", opacity: 0.4 },
    "&[data-invalid]": { borderColor: "red.default" },
  }),
  itemGroup: css({ display: "flex", flexDirection: "column", gap: "3" }),
  item: css({
    animation: "fadeIn 0.25s ease-out",
    background: "bg.default",
    borderColor: "border.default",
    borderRadius: "l3",
    borderWidth: "1px",
    columnGap: "3",
    display: "grid",
    gridTemplateAreas: "'preview name delete' 'preview size delete'",
    gridTemplateColumns: "auto 1fr auto",
    padding: "4",
  }),
  itemPreview: css({ color: "fg.muted", gridArea: "preview" }),
  itemPreviewImage: css({ aspectRatio: "1", objectFit: "scale-down", width: "10", height: "10" }),
  fileIcon: css({
    // Not in Park: files without a picture.
    width: "10",
    height: "10",
    padding: "2",
  }),
  itemName: css({
    color: "fg.default",
    fontSize: "sm",
    lineHeight: "1.25rem",
    fontWeight: "medium",
    gridArea: "name",
    overflowWrap: "anywhere",
  }),
  itemSizeText: css({
    color: "fg.muted",
    fontSize: "sm",
    lineHeight: "1.25rem",
    gridArea: "size",
  }),
  trigger: css(buttonRecipe.raw({ variant: "outline", size: "sm" })),
  itemDeleteTrigger: css(
    iconButtonRecipe.raw({ variant: "ghost", size: "sm" }),
    css.raw({ alignSelf: "flex-start", gridArea: "delete" }),
  ),
};
