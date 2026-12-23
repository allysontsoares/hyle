# Hylē

Copy-paste React components on Park UI tokens, for **Panda CSS** or **Tailwind CSS v4**. Same API, same pixels.

This package is the CLI. It copies the source of the components into your app, where it is yours to change.

## Usage

The CLI needs [Bun](https://bun.sh/) 1.3 or later. Your app can use npm, pnpm, yarn or Bun, in Next.js or Vite, through PostCSS.

```bash
bunx @hyle-ui/react init --engine tailwind   # or --engine panda
bunx @hyle-ui/react add button               # or --all
```

```tsx
import { Button } from "@/components/ui/button";

export default function Page() {
  return <Button>Save</Button>;
}
```

- `init` takes the theme: `--accent teal --gray slate --radius md`. Run it again to change it.
- `add` never replaces a file you edited, unless you pass `--overwrite`.
- Dark mode follows a `dark` class on `<html>`.
- The Tailwind theme replaces Tailwind's default scales (text, radius, shadow…) with Park UI's, and keeps its colors.
- `date-picker` waits for a Kenos UI release and cannot be added yet.

Run `bunx @hyle-ui/react --help` for every option.

## Credits

- [Park UI](https://park-ui.com/): design tokens and component recipes (MIT)
- [Radix Colors](https://www.radix-ui.com/colors): color scales (MIT)
- [Kenos UI](https://kenos-ui.vercel.app/) and [Ark UI](https://ark-ui.com/): headless primitives

## License

MIT. See the LICENSE file, including third-party notices.
