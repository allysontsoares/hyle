"use client";

/**
 * Menu on Ark UI's `Menu`: focus, keyboard, typeahead and positioning. Besides plain items and
 * groups it has branches (`MenuBranch`): items that expand in place, pushing the rest down, in
 * place of a flyout. That suits touch screens and long menus.
 *
 * Clicks inside the menu, or on its trigger, do not bubble in React: a menu in a clickable row
 * would otherwise click the row, even through the portal.
 */
import { Collapsible } from "@ark-ui/react/collapsible";
import { Menu as Ark, useMenuContext } from "@ark-ui/react/menu";
import { Portal } from "@ark-ui/react/portal";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type SyntheticEvent,
} from "react";

import type { MenuSize } from "../../../shared/spec/menu.spec";
import { cn as cx } from "tailwind-variants";
import { Button, type ButtonProps } from "../button";
import {
  ScrollAreaContent,
  ScrollAreaRoot,
  ScrollAreaScrollbar,
  ScrollAreaViewport,
} from "../scroll-area";
import { menuClasses } from "./menu-variants";

export { useMenuContext } from "@ark-ui/react/menu";

const stopPropagation = (event: SyntheticEvent) => event.stopPropagation();

/** The root's size, as class names for every part. */
const ClassesContext = createContext(menuClasses());
const useClasses = () => useContext(ClassesContext);

type MenuApi = ReturnType<typeof useMenuContext>;
type Placement = NonNullable<MenuProps["positioning"]>["placement"];

/** `lock` runs when a branch toggles (see `Menu`); the positioner undoes it when it unmounts. */
const LockContext = createContext({
  lock: (_menu: MenuApi) => {},
  positionerRef: (_el: HTMLElement | null) => {},
});

export type MenuProps = ComponentProps<typeof Ark.Root> & { size?: MenuSize | undefined };

/**
 * Content is mounted on open and unmounted after the exit animation, unless overridden.
 *
 * Opening, the menu picks the side of the trigger with room. A branch that then grows past the
 * viewport would make it jump to the other side: from the first toggle on, the side is fixed and
 * the menu slides only as far as it needs, over the trigger.
 */
export function Menu({ size, positioning, ...props }: MenuProps) {
  const classes = useMemo(() => menuClasses({ size }), [size]);
  const placeLocked = useRef<(() => void) | null>(null);
  const placementLock = useMemo(
    () => ({
      lock: (menu: MenuApi) => {
        const { "data-placement": placement } = menu.getContentProps() as {
          "data-placement"?: Placement;
        };
        if (!placement) return;
        placeLocked.current ??= () =>
          menu.reposition({ placement, flip: false, overlap: true, updatePosition: undefined });
      },
      positionerRef: (el: HTMLElement | null) => {
        if (!el) placeLocked.current = null;
      },
    }),
    [],
  );
  return (
    <ClassesContext.Provider value={classes}>
      <LockContext.Provider value={placementLock}>
        <Ark.Root
          lazyMount
          unmountOnExit
          positioning={{
            ...positioning,
            updatePosition: async ({ updatePosition }) =>
              placeLocked.current ? placeLocked.current() : updatePosition(),
          }}
          {...props}
        />
      </LockContext.Provider>
    </ClassesContext.Provider>
  );
}

/** A `Button` that opens the menu. With `asChild`, your own button does, e.g. an `IconButton`. */
export function MenuTrigger({ asChild, children, ...props }: ButtonProps & { asChild?: boolean }) {
  return (
    <Ark.Trigger asChild onClick={stopPropagation}>
      {asChild ? children : <Button {...props}>{children}</Button>}
    </Ark.Trigger>
  );
}

export type MenuContentProps = ComponentProps<typeof Ark.Content> & {
  /** Render at the end of `<body>`. Default `true`. */
  portal?: boolean;
};

/** The menu box and the element that positions it. A menu taller than the room scrolls inside. */
export function MenuContent({ className, portal = true, children, ...props }: MenuContentProps) {
  const classes = useClasses();
  const menu = useMenuContext();
  const { positionerRef } = useContext(LockContext);
  const list = useRef<HTMLDivElement>(null);
  const byKeyboard = useRef(false);

  // Ark scrolls its own content element to the highlighted item; here the scroll area does.
  useEffect(() => {
    if (!byKeyboard.current || !menu.highlightedValue) return;
    list.current?.querySelector("[data-highlighted]")?.scrollIntoView({ block: "nearest" });
  }, [menu.highlightedValue]);

  // The focus stays on the box, so branches answer to → and ← from here, as in a tree view:
  // → opens the highlighted branch; ← closes it or, from inside one, goes up to its row.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    byKeyboard.current = true;
    const item = event.currentTarget.querySelector<HTMLElement>("[data-highlighted]");
    if (!item) return;
    const expanded = item.getAttribute("aria-expanded");
    if (event.key === "ArrowRight" && expanded === "false") item.click();
    if (event.key !== "ArrowLeft") return;
    if (expanded === "true") return item.click();
    const parent = item.closest<HTMLElement>("[data-branch]")?.dataset.branch;
    if (parent) menu.setHighlightedValue(parent);
  };

  return (
    <Portal disabled={!portal}>
      <Ark.Positioner ref={positionerRef} className={classes.positioner}>
        <Ark.Content
          className={cx(classes.content, className)}
          onClick={stopPropagation}
          onKeyDown={onKeyDown}
          onPointerMove={() => {
            byKeyboard.current = false;
          }}
          {...props}
        >
          <ScrollAreaRoot>
            {/* Not a tab stop, and a click hands the focus back: it belongs to the menu. */}
            <ScrollAreaViewport
              tabIndex={-1}
              onFocus={(event) => {
                if (event.target !== event.currentTarget) return;
                event.currentTarget
                  .closest<HTMLElement>("[role=menu]")
                  ?.focus({ preventScroll: true });
              }}
            >
              <ScrollAreaContent ref={list} className={classes.list}>
                {children}
              </ScrollAreaContent>
            </ScrollAreaViewport>
            <ScrollAreaScrollbar />
          </ScrollAreaRoot>
        </Ark.Content>
      </Ark.Positioner>
    </Portal>
  );
}

export type MenuItemProps = Omit<ComponentProps<typeof Ark.Item>, "value"> & {
  /** Identifies the item in the root's `onSelect`. Default: a generated id. */
  value?: string | undefined;
  /** A destructive action, in red. */
  danger?: boolean;
};

export function MenuItem({ value, danger, className, ...props }: MenuItemProps) {
  const id = useId();
  return (
    <Ark.Item
      value={value ?? id}
      data-danger={danger ? "" : undefined}
      className={cx(useClasses().item, className)}
      {...props}
    />
  );
}

/** Items under a `MenuItemGroupLabel`, which names the group. */
export function MenuItemGroup({ className, ...props }: ComponentProps<typeof Ark.ItemGroup>) {
  return <Ark.ItemGroup className={cx(useClasses().itemGroup, className)} {...props} />;
}

export function MenuItemGroupLabel({
  className,
  ...props
}: ComponentProps<typeof Ark.ItemGroupLabel>) {
  return <Ark.ItemGroupLabel className={cx(useClasses().itemGroupLabel, className)} {...props} />;
}

export function MenuSeparator({ className, ...props }: ComponentProps<typeof Ark.Separator>) {
  return <Ark.Separator className={cx(useClasses().separator, className)} {...props} />;
}

const BranchContext = createContext({ value: "", open: false, group: false, toggle: () => {} });

export type MenuBranchProps = ComponentProps<"div"> & {
  /** Identifies the branch in the root's `onSelect`. Default: a generated id. */
  value?: string | undefined;
  /** Look like a section title, with children not indented. For first-level branches. */
  group?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** A `MenuBranchTrigger` and the `MenuBranchContent` it expands in place. Branches can nest. */
export function MenuBranch({
  value,
  group = false,
  defaultOpen = false,
  onOpenChange,
  className,
  ...props
}: MenuBranchProps) {
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);
  const menu = useMenuContext();
  const { lock } = useContext(LockContext);
  const toggle = () => {
    lock(menu);
    setOpen(!open);
    onOpenChange?.(!open);
  };
  return (
    <BranchContext.Provider value={{ value: value ?? id, open, group, toggle }}>
      <Collapsible.Root
        open={open}
        lazyMount
        unmountOnExit
        className={cx(useClasses().branch, className)}
        {...props}
      />
    </BranchContext.Provider>
  );
}

const ChevronDown = ({ className }: { className: string | undefined }) => (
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
    <path d="m6 9 6 6 6-6" />
  </svg>
);

/** The row that opens and closes the branch; it does not close the menu. */
export function MenuBranchTrigger({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof Ark.Item>, "value" | "onSelect" | "closeOnSelect" | "asChild">) {
  const classes = useClasses();
  const { value, open, group, toggle } = useContext(BranchContext);
  return (
    <Ark.Item
      value={value}
      closeOnSelect={false}
      onSelect={toggle}
      aria-expanded={open}
      className={cx(group ? classes.groupTriggerItem : classes.triggerItem, className)}
      {...props}
    >
      {children}
      <ChevronDown className={classes.branchIndicator} />
    </Ark.Item>
  );
}

/** Mounted only while open: what loads on mount loads when the branch expands. */
export function MenuBranchContent({ className, ...props }: ComponentProps<"div">) {
  const classes = useClasses();
  const { value, group } = useContext(BranchContext);
  const labelId = useMenuContext().getItemState({ value }).id;
  return (
    <Collapsible.Content data-branch={value} className={classes.branchContent}>
      <div
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- ARIA's group, inside a menu
        role="group"
        aria-labelledby={labelId}
        data-indent={group ? undefined : ""}
        className={cx(classes.branchList, className)}
        {...props}
      />
    </Collapsible.Content>
  );
}
