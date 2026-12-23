/** `hyle init`: set up one CSS engine with Hylē's tokens. */
import { createTailwindThemeCss } from "../tailwind/create-theme-css";
import type { ThemeConfig } from "../shared/tokens/theme";
import { copyFiles, printResults } from "./add";
import {
  createPandaConfig,
  createPostcssConfig,
  pandaOutdir,
  POSTCSS_PLUGINS,
  updatePandaConfig,
  wireGlobalCss,
} from "./engines";
import { CONFIG_FILE, defaultConfig, type HyleConfig } from "./layout";
import type { Project } from "./project";
import { loadRegistry, type Engine } from "./registry";

export interface InitOptions {
  engine: Engine | undefined;
  /** Global stylesheet, when it is not in one of the usual paths. */
  css: string | undefined;
  theme: Partial<ThemeConfig>;
  install: boolean;
}

const PANDA_CONFIGS = ["ts", "mts", "js", "mjs"].map((ext) => `panda.config.${ext}`);
const POSTCSS_CONFIGS = [
  ...["mjs", "js", "cjs", "ts", "mts", "cts"].map((ext) => `postcss.config.${ext}`),
  ".postcssrc",
  ".postcssrc.json",
];

function resolveEngine(project: Project, options: InitOptions, previous?: HyleConfig): Engine {
  if (options.engine) return options.engine;
  if (previous) return previous.engine;
  const dependencies = project.dependencies();
  const panda = "@pandacss/dev" in dependencies;
  const tailwind = "tailwindcss" in dependencies;
  if (panda === tailwind) throw new Error("Which engine? Pass --engine panda or tailwind.");
  return panda ? "panda" : "tailwind";
}

/** Returns what is left for the user to do, if anything. */
function setupPostcss(project: Project, engine: Engine): string | undefined {
  const plugin = POSTCSS_PLUGINS[engine];
  const file = POSTCSS_CONFIGS.find((name) => project.exists(name));
  if (!file) {
    project.write("postcss.config.mjs", createPostcssConfig(engine));
    console.log("  + postcss.config.mjs");
    return undefined;
  }
  return project.read(file)?.includes(plugin) ? undefined : `Add "${plugin}": {} to ${file}.`;
}

function setupPanda(project: Project, config: HyleConfig): string[] {
  const todo: string[] = [];
  const existing = PANDA_CONFIGS.find((file) => project.exists(file));
  if (existing) {
    const updated = updatePandaConfig(project.read(existing) ?? "", config.theme);
    if (updated) project.write(existing, updated);
    else {
      todo.push(
        `Add createHylePreset() from "./${config.themeDir}/preset-hyle" to the presets in ${existing}, then run panda codegen.`,
      );
    }
  } else {
    project.write("panda.config.ts", createPandaConfig(config, project.srcDir));
    console.log("  + panda.config.ts");
  }

  const gitignore = project.read(".gitignore");
  if (gitignore !== undefined && !gitignore.includes(config.styledSystemDir)) {
    project.write(
      ".gitignore",
      `${gitignore.trimEnd()}\n\n# Panda CSS codegen\n/${config.styledSystemDir}/\n`,
    );
  }
  project.addPrepareScript("panda codegen");
  return todo;
}

export function init(project: Project, options: InitOptions): void {
  const previous = project.config();
  const engine = resolveEngine(project, options, previous);
  if (previous && previous.engine !== engine) {
    throw new Error(
      `This project already uses ${previous.engine}. To switch, delete ${CONFIG_FILE} and the copied components first.`,
    );
  }
  const present = project.dependencies();
  if (engine === "tailwind" && /^\D*[0-3]\b/.test(present.tailwindcss ?? "")) {
    throw new Error(`Hylē needs Tailwind CSS v4; this project has ${present.tailwindcss}.`);
  }
  const cssFile = options.css ?? project.globalCss();
  const css = cssFile === undefined ? undefined : project.read(cssFile);
  if (cssFile === undefined || css === undefined) {
    throw new Error("Global stylesheet not found. Pass its path with --css.");
  }

  const base = previous ?? defaultConfig(engine, project.srcDir);
  const config: HyleConfig = { ...base, theme: { ...base.theme, ...options.theme } };
  const pandaConfig = PANDA_CONFIGS.map((file) => project.read(file)).find(Boolean);
  if (!previous && pandaConfig) {
    config.styledSystemDir = pandaOutdir(pandaConfig) ?? "styled-system";
  }

  console.log(`Setting up Hylē with ${engine}`);
  const { foundation } = loadRegistry(engine);
  const todo: string[] = [];

  // An app that already runs Tailwind keeps the plugin it has (Vite, Turbopack or PostCSS).
  const hasTailwind = "tailwindcss" in present;
  if (engine === "panda" || !hasTailwind) {
    const pending = setupPostcss(project, engine);
    if (pending) todo.push(pending);
    project.addDependencies("devDependencies", foundation.devDependencies);
  }

  if (engine === "panda") {
    printResults(copyFiles(project, config, foundation.files, false));
    todo.push(...setupPanda(project, config));
  } else {
    const theme = `${config.themeDir}/theme.css`;
    project.write(theme, createTailwindThemeCss(config.theme));
    console.log(`  + ${theme}`);
  }

  project.write(cssFile, wireGlobalCss(css, cssFile, config));
  console.log(`  ~ ${cssFile}`);
  project.writeConfig(config);
  console.log(`  + ${CONFIG_FILE}`);

  if (options.install) {
    project.run("install");
    if (engine === "panda" && todo.length === 0) project.run("run", "prepare");
  }

  if (todo.length > 0) console.log(`\nLeft for you:\n${todo.map((t) => `  - ${t}`).join("\n")}`);
  console.log(
    "\nDark mode follows a `dark` class on <html>, also for Tailwind's own `dark:` utilities.",
  );
  console.log("Next: hyle add button");
}
