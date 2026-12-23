/** Reading and editing the consumer's project. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { CONFIG_FILE, type HyleConfig } from "./layout";
import type { Dependencies } from "./registry";

type PackageManager = "bun" | "pnpm" | "yarn" | "npm";

interface Manifest {
  scripts?: Record<string, string>;
  dependencies?: Dependencies;
  devDependencies?: Dependencies;
}

const LOCKFILES: [file: string, manager: PackageManager][] = [
  ["bun.lock", "bun"],
  ["bun.lockb", "bun"],
  ["pnpm-lock.yaml", "pnpm"],
  ["yarn.lock", "yarn"],
  ["package-lock.json", "npm"],
];

const GLOBAL_CSS = [
  "app/globals.css",
  "app/global.css",
  "styles/globals.css",
  "styles/global.css",
  "index.css",
  "styles.css",
  "style.css",
];

const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;

export type WriteResult = "created" | "unchanged" | "updated" | "kept";

export class Project {
  constructor(readonly root: string) {
    if (!existsSync(this.path("package.json"))) {
      throw new Error(`No package.json in ${root}. Run hyle from the root of your app.`);
    }
  }

  path(file: string): string {
    return path.join(this.root, file);
  }

  exists(file: string): boolean {
    return existsSync(this.path(file));
  }

  /** Contents with `\n` line endings, or `undefined` when the file does not exist. */
  read(file: string): string | undefined {
    if (!this.exists(file)) return undefined;
    return readFileSync(this.path(file), "utf8").replace(/\r\n/g, "\n");
  }

  /** Write a file. An existing one with other contents is kept unless `overwrite` is set. */
  write(file: string, content: string, overwrite = true): WriteResult {
    const existing = this.read(file);
    if (existing === content) return "unchanged";
    if (existing !== undefined && !overwrite) return "kept";
    mkdirSync(path.dirname(this.path(file)), { recursive: true });
    writeFileSync(this.path(file), content);
    return existing === undefined ? "created" : "updated";
  }

  get srcDir(): string {
    return this.exists("src") ? "src" : "";
  }

  config(): HyleConfig | undefined {
    const content = this.read(CONFIG_FILE);
    return content === undefined ? undefined : (JSON.parse(content) as HyleConfig);
  }

  writeConfig(config: HyleConfig): void {
    this.write(CONFIG_FILE, json(config));
  }

  manifest(): Manifest {
    return JSON.parse(this.read("package.json") ?? "{}") as Manifest;
  }

  dependencies(): Dependencies {
    const { dependencies, devDependencies } = this.manifest();
    return { ...dependencies, ...devDependencies };
  }

  /** Add the packages the project does not list yet. Returns their names. */
  addDependencies(key: "dependencies" | "devDependencies", wanted: Dependencies): string[] {
    const present = this.dependencies();
    const missing = Object.entries(wanted).filter(([name]) => !(name in present));
    if (missing.length === 0) return [];
    const manifest = this.manifest();
    manifest[key] = Object.fromEntries(
      [...Object.entries(manifest[key] ?? {}), ...missing].sort(([a], [b]) => (a < b ? -1 : 1)),
    );
    this.write("package.json", json(manifest));
    return missing.map(([name]) => name);
  }

  /** Run a command after every install, keeping the `prepare` script the project may have. */
  addPrepareScript(command: string): void {
    const manifest = this.manifest();
    const current = manifest.scripts?.prepare;
    if (current?.includes(command)) return;
    manifest.scripts = {
      ...manifest.scripts,
      prepare: current ? `${current} && ${command}` : command,
    };
    this.write("package.json", json(manifest));
  }

  /** From the lockfile, looking up to the root of a monorepo; npm when there is none. */
  packageManager(): PackageManager {
    for (let dir = this.root; ; dir = path.dirname(dir)) {
      const found = LOCKFILES.find(([file]) => existsSync(path.join(dir, file)));
      if (found) return found[1];
      if (dir === path.dirname(dir)) return "npm";
    }
  }

  /** Run the package manager in the project, showing its output. */
  run(...args: string[]): void {
    const manager = this.packageManager();
    const executable = Bun.which(manager);
    if (!executable) throw new Error(`${manager} is not installed.`);
    const { exitCode } = Bun.spawnSync([executable, ...args], {
      cwd: this.root,
      stdio: ["ignore", "inherit", "inherit"],
    });
    if (exitCode !== 0) throw new Error(`${manager} ${args.join(" ")} failed.`);
  }

  /** The app's global stylesheet, or `undefined` when none of the usual paths exist. */
  globalCss(): string | undefined {
    return ["src/", ""]
      .flatMap((dir) => GLOBAL_CSS.map((file) => dir + file))
      .find((file) => this.exists(file));
  }
}
