/**
 * Color scale layer: raw Radix Colors v3 values, plus the light/dark switch variables.
 *
 * Layer 1 — `--colors-<scale>-{light,dark}-{1..12,a1..a12}`: hex values from `@radix-ui/colors`.
 * Layer 2 — `--colors-<scale>-{1..12,a1..a12}`: points at the light or dark value per mode.
 *
 * Park UI's `neutral` scale has the same values as Radix `gray`, so it is an alias here.
 * The `gray` scale has no layer 2: `--colors-gray-N` is the gray *role* (see theme.ts).
 */
import * as radix from "@radix-ui/colors";

import type { VarMap } from "./types";

export const RADIX_SCALES = [
  "amber",
  "blue",
  "bronze",
  "brown",
  "crimson",
  "cyan",
  "gold",
  "grass",
  "gray",
  "green",
  "indigo",
  "iris",
  "jade",
  "lime",
  "mauve",
  "mint",
  "olive",
  "orange",
  "pink",
  "plum",
  "purple",
  "red",
  "ruby",
  "sage",
  "sand",
  "sky",
  "slate",
  "teal",
  "tomato",
  "violet",
  "yellow",
] as const;

export type RadixScale = (typeof RADIX_SCALES)[number];

/** Every scale Park UI exposes: the Radix ones plus `neutral` (alias of Radix `gray`). */
export const SCALES = [...RADIX_SCALES, "neutral"] as const;

export type Scale = (typeof SCALES)[number];

export type Mode = "light" | "dark";

export const STEPS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

/** `1..12` then `a1..a12` — the step keys every scale variable uses. */
export const STEP_KEYS = [...STEPS.map(String), ...STEPS.map((step) => `a${step}`)];

type RadixModule = Record<string, Record<string, string>>;

function radixSource(scale: Scale): RadixScale {
  return scale === "neutral" ? "gray" : scale;
}

/** Raw Radix value for one scale step, e.g. (`cyan`, `dark`, `a9`). */
export function radixValue(scale: Scale, mode: Mode, stepKey: string): string {
  const source = radixSource(scale);
  const alpha = stepKey.startsWith("a");
  const step = alpha ? stepKey.slice(1) : stepKey;
  const exportName = `${source}${mode === "dark" ? "Dark" : ""}${alpha ? "A" : ""}`;
  const value = (radix as unknown as RadixModule)[exportName]?.[
    `${source}${alpha ? "A" : ""}${step}`
  ];
  if (!value) throw new Error(`Missing Radix color ${exportName}.${source}${step}`);
  return value;
}

/** Layer 1: every raw scale value, plus black/white and their alpha steps. */
export function rawScaleVars(): VarMap {
  const vars: VarMap = {
    "--colors-black": "#000000",
    "--colors-white": "#ffffff",
  };
  const blackA = (radix as unknown as RadixModule).blackA ?? {};
  const whiteA = (radix as unknown as RadixModule).whiteA ?? {};
  for (const step of STEPS) {
    vars[`--colors-black-a${step}`] = blackA[`blackA${step}`] ?? "";
    vars[`--colors-white-a${step}`] = whiteA[`whiteA${step}`] ?? "";
  }
  for (const scale of SCALES) {
    for (const mode of ["light", "dark"] as const) {
      for (const key of STEP_KEYS) {
        vars[`--colors-${scale}-${mode}-${key}`] = radixValue(scale, mode, key);
      }
    }
  }
  return vars;
}

/** Layer 2 for one mode: `--colors-<scale>-<step>` → `var(--colors-<scale>-<mode>-<step>)`. */
export function modeScaleVars(mode: Mode): VarMap {
  const vars: VarMap = {};
  for (const scale of SCALES) {
    if (scale === "gray") continue;
    for (const key of STEP_KEYS) {
      vars[`--colors-${scale}-${key}`] = `var(--colors-${scale}-${mode}-${key})`;
    }
  }
  return vars;
}
