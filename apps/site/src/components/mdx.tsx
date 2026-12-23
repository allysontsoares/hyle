import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";

import { Demo } from "./docs/demo";
import { Install, Options, Parts, Source } from "./docs/reference";
import { EngineSwitch } from "./engine-switch";
import { ThemePicker } from "./theme-picker";

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Demo,
    EngineSwitch,
    Install,
    Options,
    Parts,
    Source,
    Tab,
    Tabs,
    ThemePicker,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;
