"use client";

/** Tabs on Ark UI's `Tabs`: arrow keys move between triggers, and a marker slides to the chosen one. */
import { Tabs as Ark } from "@ark-ui/react/tabs";
import { createContext, useContext, useMemo, type ComponentProps } from "react";

import type { TabsSize, TabsVariant } from "../../../shared/spec/tabs.spec";
import { cn as cx } from "tailwind-variants";
import { tabsClasses } from "./tabs-variants";

/** The root's variant and size, as class names for every part. */
const ClassesContext = createContext(tabsClasses());
const useClasses = () => useContext(ClassesContext);

export type TabsProps = ComponentProps<typeof Ark.Root> & {
  variant?: TabsVariant | undefined;
  size?: TabsSize | undefined;
};

export function Tabs({ variant, size, className, ...props }: TabsProps) {
  const classes = useMemo(() => tabsClasses({ variant, size }), [variant, size]);
  return (
    <ClassesContext.Provider value={classes}>
      <Ark.Root className={cx(classes.root, className)} {...props} />
    </ClassesContext.Provider>
  );
}

/** Holds the triggers, and the marker behind the chosen one. */
export function TabsList({ className, children, ...props }: ComponentProps<typeof Ark.List>) {
  const classes = useClasses();
  return (
    <Ark.List className={cx(classes.list, className)} {...props}>
      {children}
      <Ark.Indicator className={classes.indicator} />
    </Ark.List>
  );
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof Ark.Trigger>) {
  return <Ark.Trigger className={cx(useClasses().trigger, className)} {...props} />;
}

export function TabsContent({ className, ...props }: ComponentProps<typeof Ark.Content>) {
  return <Ark.Content className={cx(useClasses().content, className)} {...props} />;
}
