"use client";

/**
 * Select on `@kenos-ui/react-select`, styled after Park UI. Parts for free composition, plus
 * `Select`: label, trigger and list from an `options` array.
 */
import { Select as Kenos, type SelectRootProps as KenosRootProps } from "@kenos-ui/react-select";
import { createContext, useContext, useMemo, type ComponentProps, type ReactNode } from "react";
import { cn as cx } from "tailwind-variants";

import type { SelectSize, SelectVariant } from "../../../shared/spec/select.spec";
import { selectClasses } from "./select-variants";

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

/** The root's variant and size, as class names for every part. */
const ClassesContext = createContext(selectClasses({}));
const useClasses = () => useContext(ClassesContext);

export type SelectRootProps = KenosRootProps & {
  variant?: SelectVariant | undefined;
  size?: SelectSize | undefined;
  className?: string | undefined;
};

/** Kenos' root plus Park's root box. With `name`, it also renders the native select for forms. */
export function SelectRoot({ variant, size, className, children, ...props }: SelectRootProps) {
  const classes = useMemo(() => selectClasses({ variant, size }), [variant, size]);
  return (
    <ClassesContext.Provider value={classes}>
      <Kenos.Root {...(props as KenosRootProps)}>
        <div className={cx(classes.root, className)}>
          {children}
          <Kenos.HiddenSelect />
        </div>
      </Kenos.Root>
    </ClassesContext.Provider>
  );
}

export function SelectLabel({ className, ...props }: ComponentProps<typeof Kenos.Label>) {
  return <Kenos.Label className={cx(useClasses().label, className)} {...props} />;
}

export function SelectTrigger({ className, ...props }: ComponentProps<typeof Kenos.Trigger>) {
  return <Kenos.Trigger className={cx(useClasses().trigger, className)} {...props} />;
}

/** The selected label, or `placeholder`. */
export const SelectValueText = Kenos.Value;

export function SelectIndicator({
  className,
  children,
  ...props
}: ComponentProps<typeof Kenos.Icon>) {
  return (
    <Kenos.Icon className={cx(useClasses().indicator, className)} {...props}>
      {children ?? <ChevronsUpDown />}
    </Kenos.Icon>
  );
}

/** Clears the value; shown only while there is one. Place it beside the trigger, not inside. */
export function SelectClearTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof Kenos.ClearTrigger>) {
  return (
    <Kenos.ClearTrigger className={cx(useClasses().clearTrigger, className)} {...props}>
      {children ?? <Close />}
    </Kenos.ClearTrigger>
  );
}

/** The popup: Kenos' positioned element around Park's box (`className` goes here) and the list. */
export function SelectContent({
  className,
  children,
  portal = true,
  sameWidth = true,
  ...props
}: ComponentProps<typeof Kenos.Content>) {
  const classes = useClasses();
  return (
    <Kenos.Content className={classes.positioner} portal={portal} sameWidth={sameWidth} {...props}>
      <div className={cx(classes.content, className)}>
        <Kenos.List className={classes.list}>{children}</Kenos.List>
      </div>
    </Kenos.Content>
  );
}

export const SelectItemGroup = Kenos.Group;

export function SelectItemGroupLabel({
  className,
  ...props
}: ComponentProps<typeof Kenos.GroupLabel>) {
  return <Kenos.GroupLabel className={cx(useClasses().itemGroupLabel, className)} {...props} />;
}

/** Put the label in a `SelectItemText`: the trigger shows that text. */
export function SelectItem({ className, ...props }: ComponentProps<typeof Kenos.Item>) {
  return <Kenos.Item className={cx(useClasses().item, className)} {...props} />;
}
// Kenos finds items by this name to know their labels before the list first opens.
SelectItem.displayName = "Select.Item";

export const SelectItemText = Kenos.ItemText;

/** The check mark, visible on selected items. */
export function SelectItemIndicator({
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

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean | undefined;
}

type WithoutChildren<T> = T extends unknown ? Omit<T, "children" | "items"> : never;

export type SelectProps = WithoutChildren<SelectRootProps> & {
  options: readonly SelectOption[];
  label?: ReactNode;
  placeholder?: string | undefined;
  /** Props for the popup (side, align, portal…). */
  contentProps?: ComponentProps<typeof Kenos.Content>;
};

/** Label, trigger and list. */
export function Select({ options, label, placeholder, contentProps, ...props }: SelectProps) {
  return (
    <SelectRoot {...(props as SelectRootProps)}>
      {label ? <SelectLabel>{label}</SelectLabel> : null}
      <SelectTrigger>
        <SelectValueText placeholder={placeholder} />
        <SelectIndicator />
      </SelectTrigger>
      <SelectContent {...contentProps}>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value} disabled={option.disabled}>
            <SelectItemText>{option.label}</SelectItemText>
            <SelectItemIndicator />
          </SelectItem>
        ))}
      </SelectContent>
    </SelectRoot>
  );
}
