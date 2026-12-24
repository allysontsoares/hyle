#!/usr/bin/env bun
/** Hylē CLI entry. */
import { parseArgs } from "node:util";

import { ACCENT_COLORS, BORDER_RADII, GRAY_COLORS, type ThemeConfig } from "../shared/tokens/theme";
import { add } from "./add";
import { init } from "./init";
import { Project } from "./project";
import { ENGINES } from "./registry";

const HELP = `hyle — copy-paste React components for Panda CSS or Tailwind CSS

Usage:
  hyle init [--engine panda|tailwind]   Set up the engine and the tokens
  hyle add <component…>                 Copy components into your app

init options:
  --engine <name>     ${ENGINES.join(" | ")} (detected when the app has only one)
  --accent <scale>    ${ACCENT_COLORS.join(", ")}
  --gray <scale>      ${GRAY_COLORS.join(", ")}
  --radius <size>     ${BORDER_RADII.join(", ")}
  --css <path>        Global stylesheet, when it is not in a usual path

add options:
  --all               Every component
  --overwrite         Replace files you changed

  --no-install        Edit package.json without installing
`;

function oneOf<T extends string>(
  flag: string,
  value: string | undefined,
  options: readonly T[],
): T | undefined {
  if (value === undefined) return undefined;
  const option = options.find((candidate) => candidate === value);
  if (!option) throw new Error(`--${flag} must be one of: ${options.join(", ")}`);
  return option;
}

function main(): void {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      engine: { type: "string" },
      accent: { type: "string" },
      gray: { type: "string" },
      radius: { type: "string" },
      css: { type: "string" },
      all: { type: "boolean", default: false },
      overwrite: { type: "boolean", default: false },
      "no-install": { type: "boolean", default: false },
      help: { type: "boolean", short: "h", default: false },
    },
  });
  const [command, ...names] = positionals;
  if (values.help || !command) {
    console.log(HELP);
    return;
  }

  const install = !values["no-install"];
  if (command === "add") {
    add(new Project(process.cwd()), names, {
      all: values.all,
      overwrite: values.overwrite,
      install,
    });
  } else if (command === "init") {
    const accentColor = oneOf("accent", values.accent, ACCENT_COLORS);
    const grayColor = oneOf("gray", values.gray, GRAY_COLORS);
    const borderRadius = oneOf("radius", values.radius, BORDER_RADII);
    const theme: Partial<ThemeConfig> = {
      ...(accentColor && { accentColor }),
      ...(grayColor && { grayColor }),
      ...(borderRadius && { borderRadius }),
    };
    init(new Project(process.cwd()), {
      engine: oneOf("engine", values.engine, ENGINES),
      css: values.css,
      theme,
      install,
    });
  } else {
    throw new Error(`Unknown command "${command}". Run hyle --help.`);
  }
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
