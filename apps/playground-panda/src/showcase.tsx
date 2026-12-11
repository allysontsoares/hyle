/**
 * Button showcase, the same in both playgrounds. Each Hylē button sits next to a plain
 * <button> with Park UI's own recipe classes (from the extracted fixture), tagged with
 * `data-compare` so `window.compareWithPark()` can diff their computed styles.
 */
import type { ComponentType, ReactNode } from "react";

import "@hyle-ui/react/shared/tokens/__fixtures__/park-recipes.css";
import { BUTTON_SIZES, BUTTON_VARIANTS } from "@hyle-ui/react/shared/spec/button.spec";
import type { ButtonSpecProps } from "@hyle-ui/react/shared/spec/button.spec";

type ButtonLike = ComponentType<ButtonSpecProps & { children?: ReactNode; "aria-label"?: string }>;

const Icon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const row = { display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" } as const;
const pair = { display: "flex", gap: 4, alignItems: "center" } as const;

export function ButtonShowcase({
  Button,
  IconButton,
}: {
  Button: ButtonLike;
  IconButton: ButtonLike;
}) {
  return (
    <div style={{ display: "grid", gap: 16, marginTop: 24 }}>
      <p style={{ fontSize: 12, opacity: 0.7 }}>Each pair: Park UI (left) · Hylē (right)</p>
      {BUTTON_VARIANTS.map((variant) => (
        <div key={variant} style={row}>
          {BUTTON_SIZES.map((size) => {
            const key = `button-${variant}-${size}`;
            return (
              <span key={size} style={pair}>
                <button
                  type="button"
                  data-compare={key}
                  data-engine="park"
                  className={`button button--variant_${variant} button--size_${size}`}
                >
                  <Icon /> Button
                </button>
                <Button data-compare={key} data-engine="hyle" variant={variant} size={size}>
                  <Icon /> Button
                </Button>
              </span>
            );
          })}
          {BUTTON_SIZES.map((size) => {
            const key = `icon-button-${variant}-${size}`;
            return (
              <span key={`icon-${size}`} style={pair}>
                <button
                  type="button"
                  aria-label="Next"
                  data-compare={key}
                  data-engine="park"
                  className={`iconButton iconButton--variant_${variant} iconButton--size_${size}`}
                >
                  <Icon />
                </button>
                <IconButton
                  aria-label="Next"
                  data-compare={key}
                  data-engine="hyle"
                  variant={variant}
                  size={size}
                >
                  <Icon />
                </IconButton>
              </span>
            );
          })}
        </div>
      ))}
      <div style={row}>
        {BUTTON_VARIANTS.map((variant) => (
          <span key={variant} style={pair}>
            <button
              type="button"
              disabled
              className={`button button--variant_${variant} button--size_md`}
            >
              Disabled
            </button>
            <Button variant={variant} disabled>
              Disabled
            </Button>
          </span>
        ))}
      </div>
    </div>
  );
}

const PROPS = [
  "display",
  "align-items",
  "justify-content",
  "vertical-align",
  "white-space",
  "user-select",
  "cursor",
  "height",
  "min-width",
  "padding-left",
  "padding-right",
  "column-gap",
  "font-size",
  "font-weight",
  "line-height",
  "color",
  "background-color",
  "background-image",
  "border-top-width",
  "border-top-style",
  "border-top-color",
  "border-top-left-radius",
  "outline-style",
  "outline-width",
  "outline-color",
  "outline-offset",
  "box-shadow",
  "transition-property",
  "transition-duration",
  "transition-timing-function",
  "scale",
];

/** States driven by the data attributes every engine's selectors also match. */
const STATES: Record<string, string[]> = {
  rest: [],
  hover: ["data-hover"],
  focusVisible: ["data-focus-visible"],
  selected: ["data-selected"],
  selectedHover: ["data-selected", "data-hover"],
  disabled: ["data-disabled"],
  disabledHover: ["data-disabled", "data-hover"],
  pressed: ["data-pressed"],
  pressedDisabled: ["data-pressed", "data-disabled"],
};

/** What Hylē adds on purpose over Park: a 95% scale while pressed, and its transition. */
function expectedHyle(prop: string, state: string, park: string): string {
  if (prop === "transition-property") return `${park}, scale`;
  if (prop === "scale" && state === "pressed") return "0.95";
  return park;
}

function styleOf(el: Element): Record<string, string> {
  // Read end values, not the first frame of a running transition.
  for (const animation of el.getAnimations({ subtree: true })) animation.finish();
  const own = getComputedStyle(el);
  const svg = el.querySelector("svg");
  const svgStyle = svg ? getComputedStyle(svg) : null;
  return {
    ...Object.fromEntries(PROPS.map((p) => [p, own.getPropertyValue(p)])),
    ...(svgStyle && { "svg width": svgStyle.width, "svg height": svgStyle.height }),
  };
}

/** Diff each Hylē button against its Park twin, in every state. Empty array = identical. */
function compareWithPark() {
  const diffs: string[] = [];
  for (const park of document.querySelectorAll('[data-engine="park"][data-compare]')) {
    const key = park.getAttribute("data-compare");
    const hyle = document.querySelector(`[data-engine="hyle"][data-compare="${key}"]`);
    if (!hyle) {
      diffs.push(`${key}: missing Hylē twin`);
      continue;
    }
    for (const [state, attrs] of Object.entries(STATES)) {
      for (const a of attrs) [park, hyle].forEach((el) => el.setAttribute(a, ""));
      const p = styleOf(park);
      const h = styleOf(hyle);
      for (const prop of Object.keys(p)) {
        const expected = expectedHyle(prop, state, p[prop] ?? "");
        if (expected !== h[prop])
          diffs.push(`${key} [${state}] ${prop}: expected=${expected} hyle=${h[prop]}`);
      }
      for (const a of attrs) [park, hyle].forEach((el) => el.removeAttribute(a));
    }
  }
  return diffs;
}

/** Computed styles of every Hylē button in every state, to diff one engine against the other. */
function snapshotHyle() {
  const out: Record<string, Record<string, string>> = {};
  for (const el of document.querySelectorAll('[data-engine="hyle"][data-compare]')) {
    for (const [state, attrs] of Object.entries(STATES)) {
      for (const a of attrs) el.setAttribute(a, "");
      out[`${el.getAttribute("data-compare")} [${state}]`] = styleOf(el);
      for (const a of attrs) el.removeAttribute(a);
    }
  }
  return out;
}

Object.assign(window, { compareWithPark, snapshotHyle });
