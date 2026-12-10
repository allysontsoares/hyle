/**
 * Write the generated Tailwind theme (`tailwind/theme.css`) from the canonical tokens.
 * The Panda preset needs no file: `panda/preset-hyle.ts` builds it from the same source.
 *
 *   bun scripts/generate-tokens.ts
 */
import { writeFileSync } from "node:fs";
import path from "node:path";

import { createTailwindThemeCss } from "../tailwind/create-theme-css";

const out = path.join(import.meta.dirname, "../tailwind/theme.css");
writeFileSync(out, createTailwindThemeCss());
console.log(`Wrote ${path.relative(process.cwd(), out)}`);
