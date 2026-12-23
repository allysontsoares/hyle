import Link from "next/link";
import type { ReactNode } from "react";

import { buttonVariants } from "@/components/ui/button";
import { Source } from "@/components/docs/reference";
import { EngineSwitch } from "@/components/engine-switch";
import { InitCommand } from "@/components/landing/install-command";
import { Seam } from "@/components/landing/seam";
import { Showcase } from "@/components/landing/showcase";
import { Wall } from "@/components/landing/wall";
import { ThemeChoices } from "@/components/theme-picker";
import { componentGroups } from "@/lib/component-groups";

const TOKENS = [
  { variable: "--colors-accent-default", panda: "accent.default", tailwind: "bg-accent-default" },
  { variable: "--colors-bg-muted", panda: "bg.muted", tailwind: "bg-bg-muted" },
  { variable: "--colors-border-default", panda: "border.default", tailwind: "bg-border-default" },
  { variable: "--colors-fg-muted", panda: "fg.muted", tailwind: "bg-fg-muted" },
];

const FOUNDATIONS = [
  {
    name: "Radix Colors",
    href: "https://www.radix-ui.com/colors",
    text: "Every scale, light and dark, as your accent or gray.",
  },
  {
    name: "Kenos UI",
    href: "https://kenos-ui.vercel.app/",
    text: "Keyboard, focus and ARIA for select, combobox and dates.",
  },
  {
    name: "Ark UI",
    href: "https://ark-ui.com/",
    text: "The behavior of everything Kenos does not cover.",
  },
];

const container = "mx-auto w-full max-w-(--fd-layout-width) px-6";

function Intro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <h2 className="font-display text-3xl leading-tight font-semibold text-balance md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-lg text-pretty text-fg-muted">{children}</p>
    </div>
  );
}

export default function HomePage() {
  const total = componentGroups().reduce((sum, group) => sum + group.links.length, 0);
  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle">
        <div className={`${container} relative z-1 lg:flex lg:min-h-176 lg:items-center`}>
          <div className="py-16 lg:w-[27rem] lg:py-24 xl:w-[31rem]">
            <h1 className="font-display text-5xl leading-none font-semibold text-balance md:text-7xl">
              Same matter, two engines
            </h1>
            <p className="mt-6 max-w-md text-lg text-pretty text-fg-muted">
              {total} React components you copy into your app and own. Styled with Panda CSS or
              Tailwind CSS, identical in both.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/docs/installation" className={buttonVariants({ size: "lg" })}>
                Get started
              </Link>
              <Link
                href="/docs/components"
                className={buttonVariants({ size: "lg", variant: "outline" })}
              >
                Browse components
              </Link>
            </div>
          </div>
        </div>
        <div className="relative h-104 lg:absolute lg:inset-y-0 lg:left-1/2 lg:h-auto lg:w-1/2 xl:left-[46%] xl:w-[54%]">
          <div className="absolute top-0 left-6 origin-top-left rotate-6 max-lg:scale-75 lg:top-4 lg:left-28">
            <Wall />
          </div>
        </div>
      </section>

      <section className={`${container} py-20 md:py-28`}>
        <Intro title="One screen, rendered twice">
          Panda CSS draws the left side in its yellow, Tailwind CSS the right in its cyan. Drag the
          seam: the accent is all that changes. The controls work, and both sides follow.
        </Intro>
        <div className="mt-12">
          <Seam />
        </div>
      </section>

      <section className="border-y border-border-subtle bg-bg-subtle py-20 md:py-28">
        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Intro title="Try them here">
              Working components, not screenshots. Each one opens its page, with options and source.
            </Intro>
            <Link href="/docs/components" className={buttonVariants({ variant: "outline" })}>
              All {total} components
            </Link>
          </div>
          <div className="mt-12">
            <Showcase />
          </div>
        </div>
      </section>

      <section className={`${container} py-20 md:py-28`}>
        <Intro title="Make it yours before you install">
          Pick an accent, a gray and a radius. The page changes with you, and so does the command
          that sets up your app.
        </Intro>
        <div className="mt-12 grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-20">
          <ThemeChoices />
          <div className="min-w-0">
            <EngineSwitch />
            <div className="mt-4">
              <InitCommand />
            </div>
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
          </div>
        </div>
      </section>

      <section className="border-t border-border-subtle py-20 md:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-20`}>
          <div>
            <Intro title="The files are yours">
              <code className="font-mono text-base text-fg-default">add button</code> writes these
              files in your repository. Change anything: the CLI never overwrites your edits unless
              you ask.
            </Intro>
            <div className="mt-8 flex">
              <EngineSwitch />
            </div>
          </div>
          <div className="min-w-0">
            <Source name="button" />
          </div>
        </div>
      </section>

      <section className="border-t border-border-subtle bg-bg-subtle">
        <dl className={`${container} grid gap-x-10 gap-y-8 py-14 sm:grid-cols-3`}>
          {FOUNDATIONS.map(({ name, href, text }) => (
            <div key={name}>
              <dt>
                <a href={href} className="font-medium underline-offset-4 hover:underline">
                  {name}
                </a>
              </dt>
              <dd className="mt-1 text-sm text-pretty text-fg-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="border-t border-border-subtle">
        <div
          className={`${container} flex flex-wrap justify-between gap-x-8 gap-y-3 py-10 text-sm text-fg-muted`}
        >
          <p>
            <span lang="grc" className="font-display text-fg-default">
              ὕλη
            </span>
            , matter: what a form is made from.
          </p>
          <p>
            MIT license. Design tokens from{" "}
            <a href="https://park-ui.com/" className="underline-offset-4 hover:underline">
              Park UI
            </a>
            .
          </p>
        </div>
      </footer>
    </>
  );
}
