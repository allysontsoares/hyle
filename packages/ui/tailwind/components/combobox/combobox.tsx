"use client";

/**
 * Combobox on `@kenos-ui/react-combobox`, styled after Park UI. Parts for free composition, plus
 * `Combobox`: label, input and filtered list from an `options` array.
 */
import {
  Combobox as Kenos,
  type ComboboxRootProps as KenosRootProps,
} from "@kenos-ui/react-combobox";
import {
  createContext,
  useContext,
  useId,
  useMemo,
  type ComponentProps,
  type ReactNode,
} from "react";
import { cn as cx } from "tailwind-variants";

import type { ComboboxSize } from "../../../shared/spec/combobox.spec";
import { comboboxClasses } from "./combobox-variants";

const Icon = ({ d }: { d: string }) => (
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
const ChevronsUpDown = () => <Icon d="m7 15 5 5 5-5M7 9l5-5 5 5" />;
const Check = () => <Icon d="M20 6 9 17l-5-5" />;
const Close = () => <Icon d="M18 6 6 18M6 6l12 12" />;

/** The root's size, as class names for every part. */
const ClassesContext = createContext(comboboxClasses());
const useClasses = () => useContext(ClassesContext);

export type ComboboxRootProps = KenosRootProps & {
  size?: ComboboxSize | undefined;
  className?: string | undefined;
};

/**
 * Kenos' root plus Park's root box. With `name`, it also renders the hidden input for forms.
 * Pass `items` (value → label) to show the label of an initial value before the list opens.
 */
export function ComboboxRoot({ size, className, children, ...props }: ComboboxRootProps) {
  const classes = useMemo(() => comboboxClasses({ size }), [size]);
  return (
    <ClassesContext.Provider value={classes}>
      <Kenos.Root {...props}>
        <div className={cx(classes.root, className)}>
          {children}
          <Kenos.HiddenInput />
        </div>
      </Kenos.Root>
    </ClassesContext.Provider>
  );
}

export function ComboboxLabel({ className, ...props }: ComponentProps<typeof Kenos.Label>) {
  return <Kenos.Label className={cx(useClasses().label, className)} {...props} />;
}

/** Holds the input and, over its right edge, the trigger. */
export function ComboboxControl({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx(useClasses().control, className)} {...props} />;
}

export function ComboboxInput({ className, ...props }: ComponentProps<typeof Kenos.Input>) {
  return <Kenos.Input className={cx(useClasses().input, className)} {...props} />;
}

export function ComboboxTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof Kenos.Trigger>) {
  return (
    <Kenos.Trigger className={cx(useClasses().trigger, className)} {...props}>
      {children ?? <ChevronsUpDown />}
    </Kenos.Trigger>
  );
}

/** Clears the value and the text; shown only while there is something to clear. */
export function ComboboxClearTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof Kenos.Clear>) {
  return (
    <Kenos.Clear className={cx(useClasses().clearTrigger, className)} {...props}>
      {children ?? <Close />}
    </Kenos.Clear>
  );
}

/** The popup: Kenos' positioned element around Park's box, which gets `className`. */
export function ComboboxContent({
  className,
  children,
  portal = true,
  sameWidth = true,
  ...props
}: ComponentProps<typeof Kenos.Content>) {
  const classes = useClasses();
  return (
    <Kenos.Content className={classes.positioner} portal={portal} sameWidth={sameWidth} {...props}>
      <div className={cx(classes.content, className)}>{children}</div>
    </Kenos.Content>
  );
}

export function ComboboxList({ className, ...props }: ComponentProps<typeof Kenos.List>) {
  return <Kenos.List className={cx(useClasses().list, className)} {...props} />;
}

/** Shown in place of the list when nothing matches. */
export function ComboboxEmpty({ className, ...props }: ComponentProps<typeof Kenos.Empty>) {
  return <Kenos.Empty className={cx(useClasses().empty, className)} {...props} />;
}

const GroupContext = createContext<string | undefined>(undefined);

/** Hidden while the filter leaves it without items. */
export function ComboboxItemGroup({ className, ...props }: ComponentProps<"div">) {
  const labelId = useId();
  return (
    <GroupContext.Provider value={labelId}>
      <div
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- ARIA's group, inside a listbox
        role="group"
        aria-labelledby={labelId}
        className={cx(useClasses().itemGroup, className)}
        {...props}
      />
    </GroupContext.Provider>
  );
}

export function ComboboxItemGroupLabel({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      id={useContext(GroupContext)}
      className={cx(useClasses().itemGroupLabel, className)}
      {...props}
    />
  );
}

/** Put the label in a `ComboboxItemText`: the filter and the input use that text. */
export function ComboboxItem({ className, ...props }: ComponentProps<typeof Kenos.Item>) {
  return <Kenos.Item className={cx(useClasses().item, className)} {...props} />;
}

export const ComboboxItemText = Kenos.ItemText;

/** The check mark, visible on the selected item. */
export function ComboboxItemIndicator({
  className,
  children,
  ...props
}: ComponentProps<typeof Kenos.ItemIndicator>) {
  return (
    <Kenos.ItemIndicator className={cx(useClasses().itemIndicator, className)} {...props}>
      {children ?? <Check />}
    </Kenos.ItemIndicator>
  );
}

export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean | undefined;
}

export type ComboboxProps = Omit<ComboboxRootProps, "children" | "items"> & {
  options: readonly ComboboxOption[];
  label?: ReactNode;
  placeholder?: string | undefined;
  /** Shown when nothing matches. */
  emptyText?: ReactNode;
  /** Props for the popup (side, align, portal…). */
  contentProps?: ComponentProps<typeof Kenos.Content>;
};

/** Label, input with trigger, and list. */
export function Combobox({
  options,
  label,
  placeholder,
  emptyText,
  contentProps,
  ...props
}: ComboboxProps) {
  const items = useMemo(
    () => Object.fromEntries(options.map((option) => [option.value, option.label])),
    [options],
  );
  return (
    <ComboboxRoot items={items} {...props}>
      {label ? <ComboboxLabel>{label}</ComboboxLabel> : null}
      <ComboboxControl>
        <ComboboxInput placeholder={placeholder} />
        <ComboboxTrigger />
      </ComboboxControl>
      <ComboboxContent {...contentProps}>
        <ComboboxEmpty>{emptyText}</ComboboxEmpty>
        <ComboboxList>
          {options.map((option) => (
            <ComboboxItem key={option.value} value={option.value} disabled={option.disabled}>
              <ComboboxItemText>{option.label}</ComboboxItemText>
              <ComboboxItemIndicator />
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </ComboboxRoot>
  );
}
