/** Where each source file of the package lands in the consumer project. */
import path from "node:path";

import { DEFAULT_THEME, type ThemeConfig } from "../shared/tokens/theme";
import type { Engine } from "./registry";

export const CONFIG_FILE = "hyle.json";

/** Contents of `hyle.json`. Paths are relative to the project root, with `/`. */
export interface HyleConfig {
  engine: Engine;
  /** Components, with their specs in `spec/`. */
  componentsDir: string;
  /** Tokens: the Panda preset or the Tailwind theme. */
  themeDir: string;
  /** Panda's generated code; unused by Tailwind. */
  styledSystemDir: string;
  theme: ThemeConfig;
}

/** `srcDir` is `src` or, in projects without one, an empty string. */
export function defaultConfig(engine: Engine, srcDir: string): HyleConfig {
  return {
    engine,
    componentsDir: path.posix.join(srcDir, "components/ui"),
    themeDir: path.posix.join(srcDir, "theme"),
    styledSystemDir: path.posix.join(srcDir, "styled-system"),
    theme: DEFAULT_THEME,
  };
}

/** Destination of a package path (file or import target), relative to the project root. */
export function destinationOf(source: string, config: HyleConfig): string {
  const roots: [from: string, to: string][] = [
    [`${config.engine}/components/`, config.componentsDir],
    [`${config.engine}/styled-system/`, config.styledSystemDir],
    ["shared/spec/", `${config.componentsDir}/spec`],
    ["shared/tokens/", `${config.themeDir}/tokens`],
    // The path itself, for `import "../shared/tokens"`.
    ["shared/tokens", `${config.themeDir}/tokens`],
    [`${config.engine}/`, config.themeDir],
  ];
  const root = roots.find(([from]) => source.startsWith(from));
  if (!root) throw new Error(`No destination for ${source}`);
  return path.posix.join(root[1], source.slice(root[0].length));
}

export const RELATIVE_IMPORT = /(\b(?:from|import)\s*)(["'])(\.{1,2}\/[^"']+)\2/g;

/** Relative specifier from one project file to another path, both from the project root. */
export function relativeSpecifier(fromFile: string, to: string): string {
  const relative = path.posix.relative(path.posix.dirname(fromFile), to);
  return relative.startsWith(".") ? relative : `./${relative}`;
}

/** Point the relative imports of a copied file at the consumer's layout. */
export function rewriteImports(content: string, source: string, config: HyleConfig): string {
  const destination = destinationOf(source, config);
  return content.replace(RELATIVE_IMPORT, (_match, keyword, quote, specifier) => {
    const target = path.posix.join(path.posix.dirname(source), specifier);
    const rewritten = relativeSpecifier(destination, destinationOf(target, config));
    return `${keyword}${quote}${rewritten}${quote}`;
  });
}
