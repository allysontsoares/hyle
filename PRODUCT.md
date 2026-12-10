# Product

## Register

brand

## Users

**Primary:** React/TypeScript developers who like Park UI's look but don't want a runtime dependency on it — they want source they own, in the CSS engine their app already uses (Panda CSS or Tailwind CSS v4).

**Secondary:** Teams with apps on both engines (a Panda design-system app next to a Tailwind marketing site, a Tailwind app migrating to Panda or back) that need one visual language across them.

**Tertiary:** Contributors working in the monorepo (`packages/ui`, playgrounds, CLI, site).

Context: users arrive from the landing (identity, engine picker, install command) or directly into docs (component API, per-engine source, live demo with accent/gray picker). Both surfaces render the real components and must feel like one product.

## Product Purpose

Hylē is a copy-paste React component library. `hyle init --engine panda|tailwind` sets up tokens; `hyle add <component>` copies the source into your repo. Headless behavior comes from Kenos UI primitives, with Ark UI where Kenos has no equivalent.

**The differentiator is parity, not "another Tailwind kit".** shadcn/ui and many others already cover Tailwind copy-paste. Hylē's claim is narrower and checkable:

- **One token source, two engines.** Colors (Radix Colors in Park UI's semantic layers), spacing, radii, typography, shadows, motion and keyframes live once in `packages/ui/shared/tokens` and are generated into a Panda preset and a Tailwind v4 theme with the same CSS variable names and values.
- **Same pixels.** Each component's Panda and Tailwind versions render identically, light and dark — verified side by side.
- **Park UI's visual language**, with any Radix scale as accent or gray.

Success looks like:

- A developer runs `bunx @hyle-ui/react init --engine tailwind` (or `panda`) and `add button` in a clean Next app and ships a styled, themed component in one session.
- Switching engines on a docs page changes the source, not the rendered component.
- Token tests prove the generated colors match Park UI and that both engines resolve to the same values.

## Brand Personality

**Three words:** Material · Precise · Owned

- **Material** — _hylē_ is Aristotle's word for matter: the stuff a form is made from. The library is raw material — source you shape, not a package you configure.
- **Precise** — parity is tested, not claimed; tokens come from one place.
- **Owned** — copy-paste is the promise; the site shows real source landing in your repo.

**Voice:** Direct, technical, proof-first. Show the CLI, show both engines' source, skip hype metrics.

## Anti-references

- shadcn clone aesthetic — navy/zinc kit with no configurable accent or gray
- "Supports every framework" checkbox marketing — two engines, done well, is the whole pitch
- Flashy marketing — gradient hero text, glassmorphism, accent glow blobs
- AI slop — uppercase eyebrow kickers on every section, ghost cards, over-rounded cards (24px+)

## Design Principles

1. **Tokens are the source of truth** — No hand-written token in two places. If a value appears in both the Panda preset and the Tailwind theme, it was generated.
2. **Spec before style** — Variants, sizes and defaults live in `shared/spec`; each engine implements the spec, never extends it alone.
3. **Same API, any primitive** — Kenos or Ark underneath, the consumer sees the same props and the same `data-*` state attributes.
4. **Park UI fidelity** — Component visuals follow Park UI's recipes; deviations are deliberate and documented.
5. **Proof over promise** — Live demos with engine toggle and accent/gray picker on every component page.

## Accessibility & Inclusion

- **Baseline:** WCAG 2.1 AA on all public surfaces (contrast, keyboard, focus visibility).
- **Motion:** Respect `prefers-reduced-motion`.
- **Color scheme:** Light and dark via the `.dark` class; semantic tokens switch, components don't.
- **Components:** Headless primitives underneath; recipes must preserve focus rings and disabled states.
