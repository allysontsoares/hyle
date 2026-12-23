/** `hyle add <component…>`: copy components, their specs and what they import. */
import { readFileSync } from "node:fs";
import path from "node:path";

import { CONFIG_FILE, destinationOf, rewriteImports, type HyleConfig } from "./layout";
import type { Project, WriteResult } from "./project";
import { loadRegistry, PACKAGE_ROOT, resolveComponents, type Dependencies } from "./registry";

export interface AddOptions {
  all: boolean;
  overwrite: boolean;
  install: boolean;
}

/** Copy package files into the project, pointing their imports at its layout. */
export function copyFiles(
  project: Project,
  config: HyleConfig,
  files: Iterable<string>,
  overwrite: boolean,
): Record<WriteResult, string[]> {
  const results: Record<WriteResult, string[]> = {
    created: [],
    updated: [],
    unchanged: [],
    kept: [],
  };
  for (const file of files) {
    const source = readFileSync(path.join(PACKAGE_ROOT, file), "utf8").replace(/\r\n/g, "\n");
    const destination = destinationOf(file, config);
    const result = project.write(destination, rewriteImports(source, file, config), overwrite);
    results[result].push(destination);
  }
  return results;
}

export function printResults(results: Record<WriteResult, string[]>): void {
  for (const file of results.created) console.log(`  + ${file}`);
  for (const file of results.updated) console.log(`  ~ ${file}`);
  if (results.unchanged.length > 0) console.log(`  ${results.unchanged.length} already up to date`);
  if (results.kept.length > 0) {
    console.log("\nKept your version of (use --overwrite to replace):");
    for (const file of results.kept) console.log(`  ! ${file}`);
  }
}

export function add(project: Project, names: string[], options: AddOptions): void {
  const config = project.config();
  if (!config) throw new Error(`No ${CONFIG_FILE} here. Run \`hyle init\` first.`);

  const registry = loadRegistry(config.engine);
  const requested = options.all
    ? registry.components.filter((item) => !item.unavailable).map((item) => item.name)
    : names;
  if (requested.length === 0) {
    const available = registry.components.map((item) => item.name).join(", ");
    throw new Error(`Which component? hyle add <component…> or --all\nAvailable: ${available}`);
  }

  const items = resolveComponents(registry, requested);
  console.log(`Adding ${items.map((item) => item.name).join(", ")}`);
  const files = new Set(items.flatMap((item) => item.files));
  printResults(copyFiles(project, config, files, options.overwrite));

  const wanted: Dependencies = Object.assign({}, ...items.map((item) => item.dependencies));
  const added = project.addDependencies("dependencies", wanted);
  if (added.length === 0) return;
  console.log(`\nDependencies: ${added.join(", ")}`);
  if (options.install) project.run("install");
}
