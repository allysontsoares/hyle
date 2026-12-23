"use client";

/**
 * File upload on Ark UI's `FileUpload`: drop or choose files, checked against `accept`, `maxFiles` and
 * `maxFileSize`. It holds the files; sending them is up to you (`onFileAccept`, or the form).
 */
import { FileUpload as Ark } from "@ark-ui/react/file-upload";
import type { ComponentProps, ReactNode } from "react";

import { cn as cx } from "tailwind-variants";
import { fileUploadClasses as classes } from "./file-upload-variants";

export type FileUploadProps = Omit<ComponentProps<typeof Ark.Root>, "children"> & {
  label?: ReactNode;
  /** Text in the drop area. */
  dropText?: ReactNode;
  /** Text of the button. */
  triggerText?: ReactNode;
};

const Icon = ({ d, className }: { d: string; className?: string | undefined }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={className}
  >
    <path d={d} />
  </svg>
);

/** The drop area, and the list of files under it. */
export function FileUpload({
  label,
  dropText = "Drop your files here",
  triggerText = "Choose files",
  className,
  ...props
}: FileUploadProps) {
  return (
    <Ark.Root className={cx(classes.root, className)} {...props}>
      {label ? <Ark.Label className={classes.label}>{label}</Ark.Label> : null}
      <Ark.Dropzone className={classes.dropzone}>
        {dropText}
        <Ark.Trigger className={classes.trigger}>{triggerText}</Ark.Trigger>
      </Ark.Dropzone>
      <Ark.Context>
        {({ acceptedFiles }) =>
          acceptedFiles.length > 0 ? (
            <Ark.ItemGroup className={classes.itemGroup}>
              {acceptedFiles.map((file, index) => (
                // oxlint-disable-next-line react/no-array-index-key -- names may repeat
                <Ark.Item key={`${file.name}-${index}`} file={file} className={classes.item}>
                  <Ark.ItemPreview className={classes.itemPreview}>
                    {file.type.startsWith("image/") ? (
                      <Ark.ItemPreviewImage className={classes.itemPreviewImage} />
                    ) : (
                      <Icon
                        className={classes.fileIcon}
                        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6"
                      />
                    )}
                  </Ark.ItemPreview>
                  <Ark.ItemName className={classes.itemName} />
                  <Ark.ItemSizeText className={classes.itemSizeText} />
                  <Ark.ItemDeleteTrigger className={classes.itemDeleteTrigger}>
                    <Icon d="M18 6 6 18M6 6l12 12" />
                  </Ark.ItemDeleteTrigger>
                </Ark.Item>
              ))}
            </Ark.ItemGroup>
          ) : null
        }
      </Ark.Context>
      <Ark.HiddenInput />
    </Ark.Root>
  );
}
