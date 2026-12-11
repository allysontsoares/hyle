/**
 * Token tests.
 *
 * 1. Park fidelity: with Park's reference theme (accent cyan, gray neutral, radius sm), the
 *    canonical tokens resolve to the same value as the Park UI CSS for every variable it
 *    declares (raw hex excluded: those are compared through what references them).
 * 2. Engine parity: the Panda preset (compiled by `panda cssgen`) and the Tailwind theme
 *    (compiled by Tailwind) declare the same variables with the same values, light and dark.
 */
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { preset as pandaBase } from "@pandacss/preset-base";
import { compile } from "tailwindcss";
import { beforeAll, describe, expect, it } from "vitest";

import {
  collectKeyframes,
  collectVars,
  normalizeValue,
  parseDeclarations,
  parseRules,
  resolveVars,
  type VarMap,
} from "../../scripts/lib/css";
import { createTailwindThemeCss } from "../../tailwind/create-theme-css";
import { COLOR_PALETTES, STATE_SELECTORS } from "../spec/common";
import reference from "./__fixtures__/park-reference.json";
import { STEP_KEYS } from "./scales";
import { createTokenVars, DEFAULT_THEME, PARK_REFERENCE_THEME } from "./theme";

const uiRoot = path.resolve(import.meta.dirname, "../..");

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** Top-level rules plus those nested in at-rules (`@layer`, `@media`). */
function flattenRules(css: string): { selector: string; body: string }[] {
  return parseRules(css).flatMap((rule) =>
    rule.selector.startsWith("@") ? flattenRules(rule.body) : [rule],
  );
}

function resolveModes(base: VarMap, dark: VarMap) {
  return { light: resolveVars(base), dark: resolveVars({ ...base, ...dark }) };
}

function mismatches(expected: VarMap, actual: VarMap, names = Object.keys(expected)) {
  return names
    .filter((name) => actual[name] !== expected[name])
    .map((name) => `${name}: expected ${expected[name]}, got ${actual[name]}`);
}

describe("Park UI fidelity (accent cyan, gray neutral)", () => {
  const { base, dark } = createTokenVars(PARK_REFERENCE_THEME);
  const ours = resolveModes(base, dark);

  for (const mode of ["light", "dark"] as const) {
    const park: VarMap = reference[mode];

    it(`accent and gray 1–12 and alpha match (${mode})`, () => {
      const names = ["accent", "gray"].flatMap((role) =>
        STEP_KEYS.map((key) => `--colors-${role}-${key}`),
      );
      expect(names.every((name) => name in park)).toBe(true);
      expect(mismatches(park, ours[mode], names)).toEqual([]);
    });

    it(`semantic colors match (${mode})`, () => {
      const names = Object.keys(park).filter((name) =>
        /^--colors-(bg|fg|border|accent-(default|emphasized|fg|text)|[a-z]+-(default|emphasized|fg|text))/.test(
          name,
        ),
      );
      expect(names.length).toBeGreaterThan(140);
      expect(mismatches(park, ours[mode], names)).toEqual([]);
    });

    it(`non-color tokens match (${mode})`, () => {
      const names = Object.keys(park).filter((name) => !name.startsWith("--colors-"));
      expect(names.length).toBeGreaterThan(190);
      expect(mismatches(park, ours[mode], names)).toEqual([]);
    });

    it(`every Park variable matches (${mode})`, () => {
      expect(mismatches(park, ours[mode])).toEqual([]);
    });
  }
});

describe("Panda × Tailwind parity (default theme)", () => {
  let panda: { light: VarMap; dark: VarMap; keyframes: ReturnType<typeof collectKeyframes> };
  let tailwind: { light: VarMap; dark: VarMap; keyframes: ReturnType<typeof collectKeyframes> };
  let tailwindUtilities = "";
  let pandaRules: { selector: string; body: string }[] = [];
  let tailwindRules: { selector: string; body: string }[] = [];

  beforeAll(async () => {
    const outfile = path.join(mkdtempSync(path.join(tmpdir(), "hyle-panda-")), "panda.css");
    const result = spawnSync(`bunx panda cssgen --outfile "${outfile}"`, {
      cwd: path.join(uiRoot, "panda"),
      encoding: "utf8",
      shell: true,
    });
    if (result.status !== 0) throw new Error(`panda cssgen failed:\n${result.stderr}`);
    const pandaCss = readFileSync(outfile, "utf8");
    pandaRules = flattenRules(pandaCss);
    const tokensLayer =
      parseRules(pandaCss).find((r) => r.selector === "@layer tokens")?.body ?? "";
    panda = {
      ...resolveModes(
        collectVars(tokensLayer, ":where(:root, :host)"),
        collectVars(tokensLayer, ".dark"),
      ),
      keyframes: collectKeyframes(tokensLayer),
    };

    const themeCss = readFileSync(path.join(uiRoot, "tailwind/theme.css"), "utf8");
    const compiler = await compile(`${themeCss}\n@tailwind utilities;`, { base: uiRoot });
    const tailwindCss = compiler.build([
      "bg-accent-default",
      "text-fg-muted",
      "rounded-l2",
      "shadow-md",
      "dark:bg-bg-default",
      ...Object.keys(STATE_SELECTORS).map((state) => `${kebab(state)}:bg-palette-a3`),
    ]);
    tailwindUtilities = tailwindCss;
    tailwindRules = flattenRules(tailwindCss);
    tailwind = {
      ...resolveModes(
        collectVars(tailwindCss, ":where(:root, :host)"),
        collectVars(tailwindCss, ".dark"),
      ),
      keyframes: collectKeyframes(tailwindCss),
    };
  }, 120_000);

  it("tailwind/theme.css is up to date with the tokens", () => {
    const onDisk = readFileSync(path.join(uiRoot, "tailwind/theme.css"), "utf8");
    expect(onDisk).toBe(createTailwindThemeCss(DEFAULT_THEME));
  });

  for (const mode of ["light", "dark"] as const) {
    it(`same variable names (${mode})`, () => {
      expect(Object.keys(tailwind[mode]).sort()).toEqual(Object.keys(panda[mode]).sort());
    });

    it(`same resolved values (${mode})`, () => {
      expect(mismatches(panda[mode], tailwind[mode])).toEqual([]);
    });

    it(`both equal the canonical tokens (${mode})`, () => {
      const { base, dark } = createTokenVars(DEFAULT_THEME);
      const canonical = resolveModes(base, dark)[mode];
      expect(mismatches(canonical, panda[mode])).toEqual([]);
    });
  }

  it("same keyframes", () => {
    const normalize = (frames: typeof panda.keyframes) =>
      Object.fromEntries(
        Object.entries(frames).map(([name, steps]) => [
          name,
          Object.fromEntries(
            Object.entries(steps).map(([step, decls]) => [
              step,
              Object.fromEntries(Object.entries(decls).map(([p, v]) => [p, normalizeValue(v)])),
            ]),
          ),
        ]),
      );
    expect(Object.keys(panda.keyframes).length).toBe(13);
    expect(normalize(tailwind.keyframes)).toEqual(normalize(panda.keyframes));
  });

  it("every palette utility sets the same variables as Panda's colorPalette", () => {
    const declarationsOf = (rules: typeof pandaRules, selector: string) => {
      const rule = rules.find((r) => r.selector === selector);
      return rule ? parseDeclarations(rule.body) : undefined;
    };
    for (const palette of COLOR_PALETTES) {
      const pandaVars = declarationsOf(pandaRules, `.color-palette_${palette}`);
      expect(pandaVars, palette).toBeDefined();
      expect(declarationsOf(tailwindRules, `.palette-${palette}`), palette).toEqual(pandaVars);
    }
  });

  it("state variants use Panda's condition selectors", () => {
    const conditions = pandaBase.conditions as Record<string, string>;
    for (const state of Object.keys(STATE_SELECTORS)) {
      const selector = (conditions[state] ?? "").replace("&", "");
      expect(tailwindUtilities, state).toContain(`.${kebab(state)}\\:bg-palette-a3${selector} {`);
    }
  });

  it("Tailwind utilities point at the Park variables", () => {
    expect(tailwindUtilities).toContain("background-color: var(--colors-accent-default)");
    expect(tailwindUtilities).toContain("border-radius: var(--radii-l2)");
    // Tailwind composes shadows with its (transparent by default) ring layers.
    expect(tailwindUtilities).toContain("--tw-shadow: var(--shadows-md)");
  });
});
