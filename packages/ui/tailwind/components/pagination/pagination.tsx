"use client";

/**
 * Pagination on Ark UI's `Pagination`: from `count` items and `pageSize`, it works out the pages and
 * which ones to skip.
 */
import { Pagination as Ark } from "@ark-ui/react/pagination";
import type { ComponentProps } from "react";

import { cn as cx } from "tailwind-variants";
import { paginationClasses as classes } from "./pagination-variants";

export type PaginationProps = Omit<ComponentProps<typeof Ark.Root>, "children">;

const Chevron = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d={d} />
  </svg>
);

/** Arrows and pages. `translations` renames the buttons for screen readers. */
export function Pagination({ className, ...props }: PaginationProps) {
  return (
    <Ark.Root className={cx(classes.root, className)} {...props}>
      <Ark.PrevTrigger className={classes.prevTrigger}>
        <Chevron d="m15 18-6-6 6-6" />
      </Ark.PrevTrigger>
      <Ark.Context>
        {({ pages }) =>
          pages.map((page, index) =>
            page.type === "page" ? (
              <Ark.Item key={page.value} {...page} className={classes.item}>
                {page.value}
              </Ark.Item>
            ) : (
              // oxlint-disable-next-line react/no-array-index-key -- a gap has no other identity
              <Ark.Ellipsis key={`ellipsis-${index}`} index={index} className={classes.ellipsis}>
                &#8230;
              </Ark.Ellipsis>
            ),
          )
        }
      </Ark.Context>
      <Ark.NextTrigger className={classes.nextTrigger}>
        <Chevron d="m9 18 6-6-6-6" />
      </Ark.NextTrigger>
    </Ark.Root>
  );
}
