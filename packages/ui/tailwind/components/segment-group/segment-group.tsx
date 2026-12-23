"use client";

/**
 * Segment group on Ark UI's `SegmentGroup`: a radio group that looks like tabs. To switch panels,
 * use `Tabs`.
 */
import { SegmentGroup as Ark } from "@ark-ui/react/segment-group";
import { createContext, useContext, useMemo, type ComponentProps } from "react";

import type { SegmentGroupSize } from "../../../shared/spec/segment-group.spec";
import { cn as cx } from "tailwind-variants";
import { segmentGroupClasses } from "./segment-group-variants";

/** The root's size, as class names for every part. */
const ClassesContext = createContext(segmentGroupClasses());

export type SegmentGroupProps = ComponentProps<typeof Ark.Root> & {
  size?: SegmentGroupSize | undefined;
};

/** Holds the items, and the marker under the chosen one. Pass an `aria-label`. */
export function SegmentGroup({
  size,
  orientation = "horizontal",
  className,
  children,
  ...props
}: SegmentGroupProps) {
  const classes = useMemo(() => segmentGroupClasses({ size }), [size]);
  return (
    <ClassesContext.Provider value={classes}>
      <Ark.Root orientation={orientation} className={cx(classes.root, className)} {...props}>
        {children}
        <Ark.Indicator className={classes.indicator} />
      </Ark.Root>
    </ClassesContext.Provider>
  );
}

export function SegmentGroupItem({
  className,
  children,
  ...props
}: ComponentProps<typeof Ark.Item>) {
  const classes = useContext(ClassesContext);
  return (
    <Ark.Item className={cx(classes.item, className)} {...props}>
      <Ark.ItemText>{children}</Ark.ItemText>
      <Ark.ItemHiddenInput />
    </Ark.Item>
  );
}
