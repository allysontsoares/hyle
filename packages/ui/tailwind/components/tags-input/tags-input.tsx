"use client";

/**
 * Tags input on Ark UI's `TagsInput`: Enter or a comma adds a tag, Backspace removes the last one
 * and a double click edits it.
 */
import { TagsInput as Ark } from "@ark-ui/react/tags-input";
import type { ComponentProps, ReactNode } from "react";

import { cn as cx } from "tailwind-variants";
import { tagsInputClasses } from "./tags-input-variants";

const classes = tagsInputClasses();

export type TagsInputProps = Omit<ComponentProps<typeof Ark.Root>, "children"> & {
  /** Without it, pass an `aria-label`. */
  label?: ReactNode;
  placeholder?: string | undefined;
};

const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export function TagsInput({
  label,
  placeholder,
  className,
  "aria-label": ariaLabel,
  ...props
}: TagsInputProps) {
  return (
    <Ark.Root className={cx(classes.root, className)} {...props}>
      {label ? <Ark.Label className={classes.label}>{label}</Ark.Label> : null}
      <Ark.Control className={classes.control}>
        <Ark.Context>
          {({ value }) =>
            value.map((tag, index) => (
              // oxlint-disable-next-line react/no-array-index-key -- tags may repeat
              <Ark.Item key={`${tag}-${index}`} index={index} value={tag}>
                <Ark.ItemPreview className={classes.itemPreview}>
                  <Ark.ItemText>{tag}</Ark.ItemText>
                  <Ark.ItemDeleteTrigger className={classes.itemDeleteTrigger}>
                    <CloseIcon />
                  </Ark.ItemDeleteTrigger>
                </Ark.ItemPreview>
                <Ark.ItemInput className={classes.itemInput} />
              </Ark.Item>
            ))
          }
        </Ark.Context>
        <Ark.Input className={classes.input} placeholder={placeholder} aria-label={ariaLabel} />
      </Ark.Control>
      <Ark.HiddenInput />
    </Ark.Root>
  );
}
