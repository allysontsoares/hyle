import Link from "next/link";
import type { ReactNode } from "react";

import { InstallCommand } from "@/components/landing/install-command";
import { Seam } from "@/components/landing/seam";
import { source } from "@/lib/source";

const TOKENS = [
  { variable: "--colors-accent-default", panda: "accent.default", tailwind: "bg-accent-default" },
  { variable: "--colors-bg-muted", panda: "bg.muted", tailwind: "bg-bg-muted" },
  { variable: "--colors-border-default", panda: "border.default", tailwind: "bg-border-default" },
  { variable: "--colors-fg-muted", panda: "fg.muted", tailwind: "bg-fg-muted" },
];

/** Component links under the sidebar's own headings, so both lists always agree. */
function componentGroups() {
  const groups: { name: ReactNode; links: { name: ReactNode; url: string }[] }[] = [];
  for (const node of source.getPageTree().children) {
    if (node.type === "separator") groups.push({ name: node.name, links: [] });
    else if (node.type === "page" && node.url.startsWith("/docs/components/")) {
      groups.at(-1)?.links.push({ name: node.name, url: node.url });
    }
  }
  return groups.filter((group) => group.links.length > 0);
}

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-3xl leading-tight font-semibold text-balance md:text-4xl">
      {children}
    </h2>
  );
}

export default function HomePage() {
  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-6">
      <section className="py-16 md:py-24">
        <h1 className="font-display text-5xl leading-none font-semibold text-balance md:text-7xl">
          Same matter, two engines
        </h1>
        <p className="mt-6 max-w-xl text-lg text-pretty text-fg-muted">
          React components you copy into your app, styled with Panda CSS or Tailwind CSS. This
          screen is rendered by both. Drag the seam and look for a difference.
        </p>
        <div className="mt-12">
          <Seam />
        </div>
      </section>

      <section className="grid gap-10 border-t border-border-subtle py-16 md:grid-cols-2 md:py-24">
        <div>
          <Heading>The files end up in your repository</Heading>
          <p className="mt-4 max-w-md text-pretty text-fg-muted">
            Set up an engine once, then add the components you need. There is no Hylē package to
            update: what you copy is yours to change, and the CLI never overwrites your edits unless
            you ask.
          </p>
          <p className="mt-4">
            <Link
              href="/docs/installation"
              className="font-medium text-accent-text underline underline-offset-4"
            >
              Installation guide
            </Link>
          </p>
        </div>
        <InstallCommand />
      </section>

      <section className="border-t border-border-subtle py-16 md:py-24">
        <Heading>Every token is defined once</Heading>
        <p className="mt-4 max-w-xl text-pretty text-fg-muted">
          Park UI&apos;s tokens on Radix Colors, generated into a Panda preset and a Tailwind theme.
          Both end in the same CSS variable, so any Radix scale can be your accent or gray in either
          one.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-xl text-left text-sm">
            <thead className="text-fg-muted">
              <tr className="border-b border-border-default">
                <th className="py-2 pr-6 font-medium">Variable</th>
                <th className="py-2 pr-6 font-medium">In Panda</th>
                <th className="py-2 font-medium">In Tailwind</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {TOKENS.map(({ variable, panda, tailwind }) => (
                <tr key={variable} className="border-b border-border-subtle">
                  <td className="flex items-center gap-4 py-3 pr-6">
                    <span
                      className="size-6 rounded-l2 border border-border-subtle"
                      style={{ background: `var(${variable})` }}
                    />
                    {variable}
                  </td>
                  <td className="py-3 pr-6">{panda}</td>
                  <td className="py-3">{tailwind}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-border-subtle py-16 md:py-24">
        <Heading>Components</Heading>
        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {componentGroups().map((group) => (
            <div key={group.links[0]?.url}>
              <h3 className="text-sm text-fg-muted">{group.name}</h3>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                {group.links.map((link) => (
                  <li key={link.url}>
                    <Link
                      href={link.url}
                      className="font-medium underline-offset-4 hover:text-accent-text hover:underline"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <footer className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-border-subtle py-10 text-sm text-fg-muted">
        <p>
          <span lang="grc" className="font-display text-fg-default">
            ὕλη
          </span>
          , matter: what a form is made from.
        </p>
        <p>
          MIT. Design from{" "}
          <a className="underline underline-offset-4" href="https://park-ui.com/">
            Park UI
          </a>{" "}
          and{" "}
          <a className="underline underline-offset-4" href="https://www.radix-ui.com/colors">
            Radix Colors
          </a>
          , behavior from{" "}
          <a className="underline underline-offset-4" href="https://kenos-ui.vercel.app/">
            Kenos UI
          </a>{" "}
          and{" "}
          <a className="underline underline-offset-4" href="https://ark-ui.com/">
            Ark UI
          </a>
          .
        </p>
      </footer>
    </main>
  );
}
