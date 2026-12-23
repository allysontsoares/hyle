/**
 * Write `registry/<engine>.json` from the components' source.
 *
 *   bun scripts/build-registry.ts
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import { ENGINES, PACKAGE_ROOT } from "../cli/registry";
import { buildRegistry } from "./lib/registry";

mkdirSync(path.join(PACKAGE_ROOT, "registry"), { recursive: true });
for (const engine of ENGINES) {
  const registry = buildRegistry(engine);
  const file = path.join(PACKAGE_ROOT, `registry/${engine}.json`);
  writeFileSync(file, `${JSON.stringify(registry, null, 2)}\n`);
  console.log(`Wrote registry/${engine}.json (${registry.components.length} components)`);
}
