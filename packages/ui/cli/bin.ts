#!/usr/bin/env bun
/**
 * Hylē CLI entry. Commands (`init`, `add`) land in stage 5.
 */
const HELP = `hyle — copy-paste React components on Park UI tokens

Usage:
  hyle init --engine panda|tailwind
  hyle add <component>
`;

console.log(HELP);
