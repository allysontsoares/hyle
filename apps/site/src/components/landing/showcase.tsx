import Link from "next/link";

import { LiveDemo } from "../docs/demo";

const TILES = [
  { demo: "slider/basic", label: "Slider" },
  { demo: "pin-input/basic", label: "Pin Input" },
  { demo: "tabs/basic", label: "Tabs", wide: true },
  { demo: "pagination/basic", label: "Pagination", wide: true },
  { demo: "angle-slider/basic", label: "Angle Slider" },
  { demo: "menu/basic", label: "Menu" },
  { demo: "select/basic", label: "Select" },
  { demo: "tags-input/basic", label: "Tags Input", wide: true },
  { demo: "number-input/basic", label: "Number Input" },
];

/** Components to try on the spot, each leading to its page. */
export function Showcase() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-l3 border border-border-subtle bg-border-subtle sm:grid-cols-2 lg:grid-cols-4">
      {TILES.map(({ demo, label, wide }) => (
        <li
          key={demo}
          className={`flex min-w-0 flex-col bg-bg-default ${wide ? "sm:col-span-2" : ""}`}
        >
          <div className="flex min-h-40 sm:min-h-52 flex-1 items-center justify-center overflow-x-auto px-6 py-8">
            <LiveDemo name={demo} />
          </div>
          <Link
            href={`/docs/components/${demo.split("/")[0]}`}
            className="px-5 pb-4 text-sm text-fg-muted underline-offset-4 hover:text-fg-default hover:underline"
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
