"use client";

/**
 * Tree on Ark UI's `TreeView`: arrow keys, typeahead and selection, for navigation or files. In a
 * dropdown, use `Menu` with branches instead: a tree and a menu would fight over the same keys.
 */
import { createTreeCollection, TreeView as Ark, type TreeNode } from "@ark-ui/react/tree-view";
import { useMemo, type ComponentProps, type ReactNode } from "react";

import { cn as cx } from "tailwind-variants";
import { treeViewClasses as classes } from "./tree-view-variants";

export interface TreeViewItem {
  /** Unique in the tree. */
  value: string;
  /** Also what typeahead searches. */
  label: string;
  disabled?: boolean;
  /** Makes it a branch. */
  children?: TreeViewItem[];
}

export type TreeViewProps = Omit<
  ComponentProps<typeof Ark.Root<TreeViewItem & TreeNode>>,
  "collection" | "children"
> & {
  items: TreeViewItem[];
  /** Without it, pass an `aria-label`. */
  label?: ReactNode;
  /** What a row shows. Default: its `label`. */
  renderItem?: (item: TreeViewItem) => ReactNode;
};

/** `onSelectionChange` and `onExpandedChange` give the values chosen and open. */
export function TreeView({
  items,
  label,
  renderItem = (item) => item.label,
  className,
  "aria-label": ariaLabel,
  ...props
}: TreeViewProps) {
  const collection = useMemo(
    () =>
      createTreeCollection<TreeViewItem>({
        rootNode: { value: "root", label: "", children: items },
      }),
    [items],
  );
  return (
    <Ark.Root collection={collection} className={cx(classes.root, className)} {...props}>
      {label ? <Ark.Label className={classes.label}>{label}</Ark.Label> : null}
      <Ark.Tree className={classes.tree} aria-label={ariaLabel}>
        {items.map((item, index) => (
          <Node key={item.value} item={item} indexPath={[index]} renderItem={renderItem} />
        ))}
      </Ark.Tree>
    </Ark.Root>
  );
}

interface NodeProps {
  item: TreeViewItem;
  indexPath: number[];
  renderItem: (item: TreeViewItem) => ReactNode;
}

function Node({ item, indexPath, renderItem }: NodeProps) {
  return (
    <Ark.NodeProvider node={item} indexPath={indexPath}>
      {item.children ? (
        <Ark.Branch className={classes.branch}>
          <Ark.BranchControl className={classes.branchControl}>
            <Ark.BranchIndicator className={classes.branchIndicator}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Ark.BranchIndicator>
            <Ark.BranchText className={classes.branchText}>{renderItem(item)}</Ark.BranchText>
          </Ark.BranchControl>
          <Ark.BranchContent className={classes.branchContent}>
            {item.children.map((child, index) => (
              <Node
                key={child.value}
                item={child}
                indexPath={[...indexPath, index]}
                renderItem={renderItem}
              />
            ))}
          </Ark.BranchContent>
        </Ark.Branch>
      ) : (
        <Ark.Item className={classes.item}>
          <Ark.ItemText className={classes.itemText}>{renderItem(item)}</Ark.ItemText>
        </Ark.Item>
      )}
    </Ark.NodeProvider>
  );
}
