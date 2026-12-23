import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";

import { ComponentGrid } from "./docs/component-grid";
import { Demo } from "./docs/demo";
import { Install, Options, Parts, Source } from "./docs/reference";
import { EngineSwitch } from "./engine-switch";
import { ThemeChoices } from "./theme-picker";

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    ComponentGrid,
    Demo,
    EngineSwitch,
    Install,
    Options,
    Parts,
    Source,
    Tab,
    Tabs,
    ThemeChoices,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;
