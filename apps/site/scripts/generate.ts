/**
 * Files the site derives from `packages/ui`, all under `src/generated` (not committed):
 *
 * - `themes.css`: accent, gray and radius choices, as attributes on `<html>`;
 * - `panda/**`: the demos and the landing's specimen again, importing the Panda components;
 * - `demos.ts`: loaders for both versions of each demo, plus its source;
 * - `components/<name>.json`: what each component page shows.
 *
 *   bun scripts/generate.ts
 */
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { defaultConfig, destinationOf, rewriteImports } from "../../../packages/ui/cli/layout";
import {
  ENGINES,
  loadRegistry,
  PACKAGE_ROOT,
  type Engine,
} from "../../../packages/ui/cli/registry";
import * as specs from "../../../packages/ui/shared/spec";
import {
  ACCENT_COLORS,
  BORDER_RADII,
  createTokenVars,
  DEFAULT_THEME,
  GRAY_COLORS,
  type ThemeConfig,
} from "../../../packages/ui/shared/tokens";
import type { ComponentData } from "../src/lib/component-data";

const src = path.join(import.meta.dirname, "../src");
const out = path.join(src, "generated");

function write(file: string, content: string): void {
  const target = path.join(out, file);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, content);
}

/** The variables one theme option decides, for each of its values. */
function themeRules(): string {
  const rules = <K extends keyof ThemeConfig>(
    attribute: string,
    key: K,
    values: readonly ThemeConfig[K][],
    owns: RegExp,
  ) =>
    values.map((value) => {
      const { base } = createTokenVars({ ...DEFAULT_THEME, [key]: value });
      const vars = Object.entries(base).filter(([name]) => owns.test(name));
      // `:where` keeps `.dark` stronger, as in the theme itself.
      return `:where([data-${attribute}="${value}"]){${vars.map(([n, v]) => `${n}:${v}`).join(";")}}`;
    });
  return [
    ...rules("accent", "accentColor", ACCENT_COLORS, /^--colors-accent-/),
    ...rules("gray", "grayColor", GRAY_COLORS, /^--colors-gray-a?\d+$/),
    ...rules("radius", "borderRadius", BORDER_RADII, /^--radii-l\d$/),
  ].join("\n");
}

const forPanda = (code: string) => code.replaceAll('"@/components/ui/', '"@/components/panda/');

function buildDemos(): void {
  const entries: string[] = [];
  for (const component of readdirSync(path.join(src, "demos"))) {
    for (const file of readdirSync(path.join(src, "demos", component))) {
      const name = `${component}/${file.replace(/\.tsx$/, "")}`;
      const code = readFileSync(path.join(src, "demos", component, file), "utf8");
      write(`panda/${name}.tsx`, forPanda(code));
      entries.push(`  ${JSON.stringify(name)}: {
    code: ${JSON.stringify(code.trimEnd())},
    tailwind: () => import("@/demos/${name}"),
    panda: () => import("@/generated/panda/${name}"),
  },`);
    }
  }
  write(
    "demos.ts",
    `import type { ComponentType } from "react";

export interface Demo {
  code: string;
  tailwind: () => Promise<{ default: ComponentType }>;
  panda: () => Promise<{ default: ComponentType }>;
}

export const demos: Record<string, Demo> = {
${entries.join("\n")}
};
`,
  );
}

const camel = (name: string) => name.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());

/** Exported parts of a component, with the first sentence of their comment. */
function partsOf(files: string[]): ComponentData["parts"] {
  return files.flatMap((file) => {
    const content = readFileSync(path.join(PACKAGE_ROOT, file), "utf8");
    const found = content.matchAll(
      /(?:\/\*\*((?:(?!\*\/)[\s\S])*)\*\/\s*)?^export (?:function|const) ([A-Z]\w*)/gm,
    );
    return [...found].map(([, comment = "", name = ""]) => ({
      name,
      description: comment
        .replace(/^\s*\* ?/gm, "")
        .replace(/\s+/g, " ")
        .trim(),
    }));
  });
}

const rank = (file: string) => (file.endsWith("/index.ts") ? 2 : file.endsWith(".tsx") ? 0 : 1);

function componentData(name: string): ComponentData {
  const spec = (specs as unknown as Record<string, specs.ComponentSpec>)[`${camel(name)}Spec`];
  if (!spec) throw new Error(`No spec for ${name}`);
  const items = Object.fromEntries(
    ENGINES.map((engine) => {
      const item = loadRegistry(engine).components.find((component) => component.name === name);
      if (!item) throw new Error(`${name} is not in the ${engine} registry`);
      return [engine, item];
    }),
  ) as Record<Engine, ReturnType<typeof loadRegistry>["components"][number]>;

  const sources = (engine: Engine) => {
    const config = defaultConfig(engine, "src");
    return (
      items[engine].files
        .filter((file) => file.startsWith(`${engine}/components/${name}/`))
        // The component first, the barrel last.
        .sort((a, b) => rank(a) - rank(b))
        .map((file) => ({
          path: destinationOf(file, config),
          code: rewriteImports(
            readFileSync(path.join(PACKAGE_ROOT, file), "utf8"),
            file,
            config,
          ).trimEnd(),
        }))
    );
  };

  return {
    name,
    options: Object.entries(spec.variants).map(([option, values]) => ({
      option,
      values: [...values],
      default: spec.defaultVariants[option] ?? null,
    })),
    parts: partsOf(
      items.tailwind.files.filter(
        (f) => f.startsWith("tailwind/components/") && f.endsWith(".tsx"),
      ),
    ),
    unavailable: items.tailwind.unavailable ?? null,
    brings: items.tailwind.registryDependencies,
    dependencies: {
      panda: Object.keys(items.panda.dependencies),
      tailwind: Object.keys(items.tailwind.dependencies),
    },
    sources: { panda: sources("panda"), tailwind: sources("tailwind") },
  };
}

rmSync(out, { recursive: true, force: true });
write("themes.css", `${themeRules()}\n`);
buildDemos();
write(
  "panda/specimen.tsx",
  forPanda(readFileSync(path.join(src, "components/landing/specimen.tsx"), "utf8")),
);
const names = loadRegistry("tailwind").components.map((component) => component.name);
for (const name of names) write(`components/${name}.json`, JSON.stringify(componentData(name)));
console.log(`Generated ${names.length} components in src/generated`);
