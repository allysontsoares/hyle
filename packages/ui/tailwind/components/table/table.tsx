"use client";

/**
 * Table on native elements. Names follow Park UI: `TableHead` is the `<thead>` and `TableHeader` a
 * `<th>`. Wider than its place? Wrap it in a `ScrollArea`.
 */
import { createContext, useContext, useMemo, type ComponentProps } from "react";

import type { TableSize, TableVariant } from "../../../shared/spec/table.spec";
import { cn as cx } from "tailwind-variants";
import { tableClasses } from "./table-variants";

/** The root's variant and size, as class names for every part. */
const ClassesContext = createContext(tableClasses());
const useClasses = () => useContext(ClassesContext);

export type TableProps = ComponentProps<"table"> & {
  variant?: TableVariant | undefined;
  size?: TableSize | undefined;
};

export function Table({ variant, size, className, ...props }: TableProps) {
  const classes = useMemo(() => tableClasses({ variant, size }), [variant, size]);
  return (
    <ClassesContext.Provider value={classes}>
      <table className={cx(classes.root, className)} {...props} />
    </ClassesContext.Provider>
  );
}

/** `<thead>` */
export function TableHead({ className, ...props }: ComponentProps<"thead">) {
  return <thead className={cx(useClasses().head, className)} {...props} />;
}

export function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return <tbody className={cx(useClasses().body, className)} {...props} />;
}

/** `<tfoot>` */
export function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
  return <tfoot className={cx(useClasses().footer, className)} {...props} />;
}

export type TableRowProps = ComponentProps<"tr"> & { selected?: boolean };

export function TableRow({ selected = false, className, ...props }: TableRowProps) {
  return (
    <tr
      data-selected={selected ? "" : undefined}
      className={cx(useClasses().row, className)}
      {...props}
    />
  );
}

/** `<th>` */
export function TableHeader({ className, ...props }: ComponentProps<"th">) {
  return <th className={cx(useClasses().header, className)} {...props} />;
}

export function TableCell({ className, ...props }: ComponentProps<"td">) {
  return <td className={cx(useClasses().cell, className)} {...props} />;
}

export function TableCaption({ className, ...props }: ComponentProps<"caption">) {
  return <caption className={cx(useClasses().caption, className)} {...props} />;
}
