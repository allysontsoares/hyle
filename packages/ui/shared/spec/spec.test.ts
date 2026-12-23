/**
 * Specs against Park UI's recipes: every spec that follows a Park recipe must declare
 * exactly the recipe's variants and states, cover its styled slots and use its palettes.
 * Source: the recipe rules extracted into `shared/tokens/__fixtures__/park-recipes.css`.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { parseRules, type CssRule } from "../../scripts/lib/css";
import { STATE_SELECTORS, type ComponentSpec, type StateName } from "./common";
import * as specs from "./index";

const css = readFileSync(
  path.join(import.meta.dirname, "../tokens/__fixtures__/park-recipes.css"),
  "utf8",
);

function flatten(rules: CssRule[]): CssRule[] {
  return rules.flatMap((rule) =>
    rule.selector.startsWith("@") ? flatten(parseRules(rule.body)) : [rule],
  );
}

/** Split a selector list on top-level commas (not those inside `:is(…)`). */
function splitSelectors(selector: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < selector.length; i++) {
    const ch = selector[i];
    if (ch === "(") depth++;
    else if (ch === ")") depth--;
    else if (ch === "," && depth === 0) {
      parts.push(selector.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(selector.slice(start).trim());
  return parts;
}

const escape = (text: string) => text.replace(/[[\]().=]/g, "\\$&");

/** A state selector matches whole tokens only (`:focus` must not match `:focus-visible`). */
const STATE_PATTERNS = Object.entries(STATE_SELECTORS).map(
  ([state, selectors]) =>
    [state as StateName, selectors.map((s) => new RegExp(`${escape(s)}(?![a-z-])`))] as const,
);

const PALETTE = /--colors-color-palette-1:\s*var\(--colors-([a-z]+)-1\)/;

const rules = flatten(parseRules(css)).flatMap((rule) =>
  splitSelectors(rule.selector).map((selector) => ({ selector, body: rule.body })),
);

function recipeInfo(recipe: string) {
  const own = new RegExp(`^\\.${recipe}(?![a-zA-Z])`);
  const head = new RegExp(`^\\.${recipe}(?:__([a-zA-Z]+))?(?:--([a-zA-Z]+)_([a-zA-Z0-9]+))?`);
  const variantOnly = new RegExp(`^\\.${recipe}--([a-zA-Z]+)_([a-zA-Z0-9]+)$`);
  const variants: Record<string, Set<string>> = {};
  const slots = new Set<string>();
  const states = new Set<StateName>();
  const variantPalettes: Record<string, Record<string, string>> = {};
  let palette: string | null = null;

  for (const { selector, body } of rules.filter((rule) => own.test(rule.selector))) {
    const parts = head.exec(selector);
    if (parts?.[1]) slots.add(parts[1]);
    if (parts?.[2] && parts[3]) (variants[parts[2]] ??= new Set()).add(parts[3]);

    for (const [state, patterns] of STATE_PATTERNS) {
      if (patterns.some((pattern) => pattern.test(selector))) states.add(state);
    }

    const paletteMatch = PALETTE.exec(body);
    if (!paletteMatch?.[1]) continue;
    if (selector === `.${recipe}` || selector === `.${recipe}__root`) palette = paletteMatch[1];
    const variant = variantOnly.exec(selector);
    if (variant?.[1] && variant[2])
      (variantPalettes[variant[1]] ??= {})[variant[2]] = paletteMatch[1];
  }
  return { variants, slots, states, palette, variantPalettes };
}

const parkSpecs = (Object.values(specs) as unknown[]).filter(
  (value): value is ComponentSpec =>
    typeof value === "object" &&
    value !== null &&
    "parkRecipe" in value &&
    !!(value as ComponentSpec).parkRecipe,
);

describe("specs follow Park UI recipes", () => {
  it("covers every Park recipe behind Hylē's components", () => {
    expect(parkSpecs.map((spec) => spec.parkRecipe).sort()).toEqual(
      [
        "accordion",
        "alert",
        "avatar",
        "badge",
        "button",
        "card",
        "checkbox",
        "clipboard",
        "colorPicker",
        "combobox",
        "datePicker",
        "dialog",
        "drawer",
        "fileUpload",
        "formLabel",
        "iconButton",
        "input",
        "menu",
        "numberInput",
        "pagination",
        "pinInput",
        "popover",
        "progress",
        "radioGroup",
        "segmentGroup",
        "select",
        "skeleton",
        "slider",
        "switchRecipe",
        "table",
        "tabs",
        "tagsInput",
        "textarea",
        "toast",
        "tooltip",
        "treeView",
      ].sort(),
    );
  });

  for (const spec of parkSpecs) {
    const park = recipeInfo(spec.parkRecipe as string);

    describe(spec.name, () => {
      it("declares Park's variants", () => {
        const sorted = (variants: Record<string, Iterable<string>>) =>
          Object.fromEntries(
            Object.entries(variants).map(([key, values]) => [key, [...values].sort()]),
          );
        expect(sorted(spec.variants)).toEqual(sorted(park.variants));
      });

      it("defaults are declared variants", () => {
        for (const [key, value] of Object.entries(spec.defaultVariants)) {
          expect(spec.variants[key]).toContain(value);
        }
      });

      it("covers Park's styled slots", () => {
        for (const slot of park.slots) expect(spec.slots ?? []).toContain(slot);
      });

      it("declares Park's states", () => {
        expect([...spec.states].sort()).toEqual([...park.states].sort());
      });

      it("uses Park's palettes", () => {
        expect(spec.colorPalette).toBe(park.palette);
        expect(spec.variantPalettes ?? {}).toEqual(park.variantPalettes);
      });
    });
  }
});
