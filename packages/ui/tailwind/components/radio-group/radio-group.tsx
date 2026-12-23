"use client";

/**
 * Radio group on Ark UI's `RadioGroup`: one choice among a few, with arrow keys and hidden native
 * inputs for forms.
 */
import { RadioGroup as Ark } from "@ark-ui/react/radio-group";
import { createContext, useContext, useMemo, type ComponentProps } from "react";

import type { RadioGroupSize } from "../../../shared/spec/radio-group.spec";
import { cn as cx } from "tailwind-variants";
import { radioGroupClasses } from "./radio-group-variants";

/** The root's size, as class names for every part. */
const ClassesContext = createContext(radioGroupClasses());
const useClasses = () => useContext(ClassesContext);

export type RadioGroupProps = ComponentProps<typeof Ark.Root> & {
  size?: RadioGroupSize | undefined;
};

/** Holds the label and the items. Without a label, pass an `aria-label`. */
export function RadioGroup({
  size,
  orientation = "vertical",
  className,
  ...props
}: RadioGroupProps) {
  const classes = useMemo(() => radioGroupClasses({ size }), [size]);
  return (
    <ClassesContext.Provider value={classes}>
      <Ark.Root orientation={orientation} className={cx(classes.root, className)} {...props} />
    </ClassesContext.Provider>
  );
}

export function RadioGroupLabel({ className, ...props }: ComponentProps<typeof Ark.Label>) {
  return <Ark.Label className={cx(useClasses().label, className)} {...props} />;
}

/** The circle with its text as children. */
export function RadioGroupItem({ className, children, ...props }: ComponentProps<typeof Ark.Item>) {
  const classes = useClasses();
  return (
    <Ark.Item className={cx(classes.item, className)} {...props}>
      <Ark.ItemControl className={classes.itemControl} />
      <Ark.ItemText className={classes.itemText}>{children}</Ark.ItemText>
      <Ark.ItemHiddenInput />
    </Ark.Item>
  );
}
