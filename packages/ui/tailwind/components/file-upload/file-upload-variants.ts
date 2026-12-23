/** Park UI's `fileUpload` slot recipe (Park UI, MIT) as Tailwind classes. */
import { buttonVariants, iconButtonVariants } from "../button/button-variants";

/** One class name per slot. */
export const fileUploadClasses = {
  root: "flex flex-col gap-4 w-[100%]",
  label: [
    // Not in Park, which relies on the page for the color.
    "text-fg-default text-sm leading-5 font-medium",
  ].join(" "),
  dropzone: [
    "items-center bg-bg-default",
    // Park leaves the color to the page, which may have it as the text's.
    "border-border-default rounded-l3 border text-fg-default flex flex-col gap-3",
    "justify-center min-h-(--sizes-xs) py-4 px-6",
    // Not in Park: looks while a file is over it, disabled and invalid.
    "data-dragging:bg-accent-a2 data-dragging:border-accent-default",
    "disabled:cursor-not-allowed disabled:opacity-40",
    "data-invalid:border-red-default",
  ].join(" "),
  itemGroup: "flex flex-col gap-3",
  item: [
    "[animation:fadeIn_0.25s_ease-out] bg-bg-default border-border-default rounded-l3 border",
    "gap-x-3 grid [grid-template-areas:'preview_name_delete'_'preview_size_delete']",
    "[grid-template-columns:auto_1fr_auto] p-4",
  ].join(" "),
  itemPreview: "text-fg-muted [grid-area:preview]",
  itemPreviewImage: "[aspect-ratio:1] object-scale-down size-10",
  fileIcon: [
    // Not in Park: files without a picture.
    "size-10 p-2",
  ].join(" "),
  itemName:
    "text-fg-default text-sm leading-5 font-medium [grid-area:name] [overflow-wrap:anywhere]",
  itemSizeText: "text-fg-muted text-sm leading-5 [grid-area:size]",
  trigger: buttonVariants({ variant: "outline", size: "sm" }),
  itemDeleteTrigger: iconButtonVariants({
    variant: "ghost",
    size: "sm",
    class: "self-start [grid-area:delete]",
  }),
};
