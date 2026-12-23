# Hylē

Copy-paste React components on Park UI tokens. **Panda CSS** or **Tailwind CSS v4** — same API, same pixels.

> _hylē_ (ὕλη): Aristotle's word for matter — the material a form is made from.

- **Copy-paste, not a dependency.** `hyle add button` copies the source into your repo.
- **Two engines, one token source.** Colors, spacing, radii, typography, shadows and motion are defined once and generated into a Panda preset and a Tailwind v4 theme with the same CSS variables.
- **Park UI's look, your colors.** Radix Colors in Park UI's semantic layers; any Radix scale as accent or gray (default: indigo on neutral).
- **Headless underneath.** Behavior and accessibility from [Kenos UI](https://kenos-ui.vercel.app/) primitives, and [Ark UI](https://ark-ui.com/) where Kenos has none.

## Status

Early development (v0.1 in progress). Components: accordion, action-bar, alert, angle-slider, avatar, badge, button, card, checkbox, clipboard, color-picker, combobox, date-picker, dialog, drawer, field, fieldset, file-upload, input, menu, number-input, pagination, pin-input, popover, progress, radio-group, scroll-area, segment-group, select, skeleton, slider, switch, table, tabs, tags-input, textarea, toast, tooltip, tree-view.

## Usage

Not on npm yet: until then, these commands work only from a local build of the package.

```bash
bunx @hyle-ui/react init --engine tailwind   # or --engine panda
bunx @hyle-ui/react add button               # or --all
```

- Works in Next.js and Vite apps, through PostCSS. The CLI runs on Bun; your app can use npm, pnpm, yarn or Bun.
- `init` takes the theme: `--accent teal --gray slate --radius md`. Run it again to change it.
- `add` never replaces a file you edited, unless you pass `--overwrite`.
- Dark mode follows a `dark` class on `<html>`.
- The Tailwind theme replaces Tailwind's default scales (text, radius, shadow…) with Park UI's, and keeps its colors.
- `date-picker` waits for a Kenos UI release and cannot be added yet.

## Monorepo

| Path                       | What                                                         |
| -------------------------- | ------------------------------------------------------------ |
| `packages/ui`              | `@hyle-ui/react`: tokens, specs, both engines, CLI, registry |
| `apps/playground-panda`    | Vite playground for the Panda engine                         |
| `apps/playground-tailwind` | Vite playground for the Tailwind engine                      |
| `apps/site`                | Landing + docs (Next.js + Fumadocs)                          |

```bash
bun install
bun run check   # lint + types
bun run build
bun run test
bun run --cwd apps/site dev   # landing and docs on localhost:3000

# in packages/ui
bun run build:registry   # after changing a component's files or imports
bun run smoke            # packed CLI in clean Next.js apps (about 2 min, uses the network)
```

Requires Bun ≥ 1.3 (workspace `catalog:` support).

See [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md).

## Credits

- [Park UI](https://park-ui.com/) — design tokens and component recipes (MIT)
- [Radix Colors](https://www.radix-ui.com/colors) — color scales (MIT)
- [Kenos UI](https://kenos-ui.vercel.app/) and [Ark UI](https://ark-ui.com/) — headless primitives

## License

MIT. See [LICENSE](LICENSE), including third-party notices.
