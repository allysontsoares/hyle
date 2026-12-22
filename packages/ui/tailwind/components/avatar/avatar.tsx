"use client";

/**
 * Avatar on Ark UI's `Avatar`: the fallback shows until the picture loads, or if it fails. Parts
 * for free composition, plus `Avatar`, from a name and a picture.
 */
import { Avatar as Ark } from "@ark-ui/react/avatar";
import { createContext, useContext, useMemo, type ComponentProps } from "react";

import type { AvatarSize } from "../../../shared/spec/avatar.spec";
import { cn as cx } from "tailwind-variants";
import { avatarClasses } from "./avatar-variants";

export { useAvatarContext } from "@ark-ui/react/avatar";

/** The root's size, as class names for every part. */
const ClassesContext = createContext(avatarClasses());
const useClasses = () => useContext(ClassesContext);

export type AvatarRootProps = ComponentProps<typeof Ark.Root> & { size?: AvatarSize | undefined };

export function AvatarRoot({ size, className, ...props }: AvatarRootProps) {
  const classes = useMemo(() => avatarClasses({ size }), [size]);
  return (
    <ClassesContext.Provider value={classes}>
      <Ark.Root className={cx(classes.root, className)} {...props} />
    </ClassesContext.Provider>
  );
}

export function AvatarImage({ className, ...props }: ComponentProps<typeof Ark.Image>) {
  return <Ark.Image className={cx(useClasses().image, className)} {...props} />;
}

export function AvatarFallback({ className, ...props }: ComponentProps<typeof Ark.Fallback>) {
  return <Ark.Fallback className={cx(useClasses().fallback, className)} {...props} />;
}

const UserIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0" />
  </svg>
);

/** First letters of the first and last names. */
function initialsOf(name: string) {
  const words = name.trim().split(/\s+/);
  const ends = words.length > 1 ? [words[0], words.at(-1)] : words;
  return ends
    .map((word) => Array.from(word ?? "")[0] ?? "")
    .join("")
    .toUpperCase();
}

export type AvatarProps = Omit<AvatarRootProps, "children"> & {
  /** Gives the initials, and names the avatar for screen readers. */
  name?: string | undefined;
  src?: string | undefined;
};

/** The picture, or the initials of `name`, or an icon. */
export function Avatar({ name, src, ...props }: AvatarProps) {
  return (
    <AvatarRoot {...props}>
      <AvatarFallback {...(name && { role: "img", "aria-label": name })}>
        {name ? initialsOf(name) : <UserIcon />}
      </AvatarFallback>
      {src ? <AvatarImage src={src} alt={name ?? ""} /> : null}
    </AvatarRoot>
  );
}
