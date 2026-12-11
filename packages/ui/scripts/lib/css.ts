/**
 * Minimal CSS helpers for the token pipeline and its tests: split a stylesheet into
 * top-level rules, read declarations, and resolve custom properties through `var()`.
 * Enough for Panda/Tailwind token output and the Park UI reference CSS; not a general parser.
 */

export interface CssRule {
  selector: string;
  body: string;
}

export type VarMap = Record<string, string>;

function stripComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

/** Top-level `selector { body }` rules, in source order. Nested blocks stay inside `body`. */
export function parseRules(css: string): CssRule[] {
  const src = stripComments(css);
  const rules: CssRule[] = [];
  let depth = 0;
  let quote: string | null = null;
  let start = 0;
  let bodyStart = 0;
  let selector = "";

  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quote) {
      if (ch === "\\") i++;
      else if (ch === quote) quote = null;
      continue;
    }
    // An escaped character (`.content_\"−\"` in a class name) is never a delimiter.
    if (ch === "\\") {
      i++;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "{") {
      if (depth === 0) {
        selector = src.slice(start, i).trim();
        bodyStart = i + 1;
      }
      depth++;
    } else if (ch === "}") {
      depth--;
      if (depth === 0) {
        rules.push({ selector, body: src.slice(bodyStart, i) });
        start = i + 1;
      }
    } else if (ch === ";" && depth === 0) {
      // top-level at-rule statement such as `@import …;`
      start = i + 1;
    }
  }
  return rules;
}

/** Declarations of a rule body as an ordered name → value map (last one wins). */
export function parseDeclarations(body: string): VarMap {
  const out: VarMap = {};
  let paren = 0;
  let quote: string | null = null;
  let start = 0;

  const flush = (end: number) => {
    const decl = body.slice(start, end).trim();
    start = end + 1;
    if (!decl) return;
    const colon = decl.indexOf(":");
    if (colon < 0) return;
    out[decl.slice(0, colon).trim()] = decl.slice(colon + 1).trim();
  };

  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (quote) {
      if (ch === "\\") i++;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === "(") paren++;
    else if (ch === ")") paren--;
    else if (ch === ";" && paren === 0) flush(i);
  }
  flush(body.length);
  return out;
}

/** Custom properties declared by every top-level rule whose selector matches. */
export function collectVars(css: string, selector: string): VarMap {
  const out: VarMap = {};
  for (const rule of parseRules(css)) {
    if (normalizeSelector(rule.selector) !== normalizeSelector(selector)) continue;
    for (const [name, value] of Object.entries(parseDeclarations(rule.body))) {
      if (name.startsWith("--")) out[name] = value;
    }
  }
  return out;
}

export function normalizeSelector(selector: string): string {
  return selector
    .replace(/\s+/g, " ")
    .replace(/\s*,\s*/g, ", ")
    .trim();
}

/** `@keyframes name { … }` → name → step → declarations. */
export function collectKeyframes(css: string): Record<string, Record<string, VarMap>> {
  const out: Record<string, Record<string, VarMap>> = {};
  for (const rule of parseRules(css)) {
    const match = /^@keyframes\s+(\S+)$/.exec(rule.selector);
    if (!match?.[1]) continue;
    const steps: Record<string, VarMap> = {};
    for (const step of parseRules(rule.body)) {
      steps[normalizeSelector(step.selector)] = parseDeclarations(step.body);
    }
    out[match[1]] = steps;
  }
  return out;
}

/** Collapse whitespace and lowercase hex so equivalent values compare equal. */
export function normalizeValue(value: string): string {
  return value
    .replace(/\s+/g, " ")
    .replace(/\s*,\s*/g, ", ")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .replace(/#[0-9a-fA-F]{3,8}\b/g, (hex) => hex.toLowerCase())
    .trim();
}

/**
 * Resolve every variable of `env` to a final value by substituting `var(--x)` (and
 * `var(--x, fallback)`) recursively. Unknown variables are left as `var(--x)`.
 */
export function resolveVars(env: VarMap): VarMap {
  const cache = new Map<string, string>();

  const resolve = (name: string, stack: string[]): string => {
    const cached = cache.get(name);
    if (cached !== undefined) return cached;
    const raw = env[name];
    if (raw === undefined) return `var(${name})`;
    if (stack.includes(name))
      throw new Error(`Cyclic CSS variable: ${[...stack, name].join(" → ")}`);
    const value = substitute(raw, [...stack, name]);
    cache.set(name, value);
    return value;
  };

  const substitute = (value: string, stack: string[]): string => {
    let out = "";
    let i = 0;
    while (i < value.length) {
      const at = value.indexOf("var(", i);
      if (at < 0) {
        out += value.slice(i);
        break;
      }
      out += value.slice(i, at);
      let depth = 1;
      let j = at + 4;
      while (j < value.length && depth > 0) {
        if (value[j] === "(") depth++;
        else if (value[j] === ")") depth--;
        j++;
      }
      const inner = value.slice(at + 4, j - 1);
      const comma = inner.indexOf(",");
      const ref = (comma < 0 ? inner : inner.slice(0, comma)).trim();
      const fallback = comma < 0 ? undefined : inner.slice(comma + 1).trim();
      out +=
        env[ref] === undefined && fallback !== undefined
          ? substitute(fallback, stack)
          : resolve(ref, stack);
      i = j;
    }
    return normalizeValue(out);
  };

  const out: VarMap = {};
  for (const name of Object.keys(env)) out[name] = resolve(name, []);
  return out;
}
