import Link from "next/link";

import { componentGroups } from "@/lib/component-groups";
import { Thumbnail } from "./thumbnail";

/** Every component as a card, by group. */
export function ComponentGrid() {
  return (
    <div className="not-prose mt-6 grid gap-12 leading-normal">
      {componentGroups().map((group) => (
        <section key={group.links[0]?.url}>
          <h2 className="font-display text-2xl font-semibold">{group.name}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {group.links.map(({ slug, title, description, url }) => (
              <li key={slug}>
                <Link
                  href={url}
                  className="group flex h-full flex-col overflow-hidden rounded-l3 border border-border-subtle bg-bg-default transition-colors hover:border-border-default"
                >
                  <span className="border-b border-border-subtle bg-bg-subtle transition-colors group-hover:bg-bg-muted">
                    <Thumbnail name={slug} />
                  </span>
                  <span className="p-4">
                    <span className="block font-medium">{title}</span>
                    <span className="mt-1 line-clamp-2 text-sm text-fg-muted">{description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
