import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import Link from "next/link";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getComponentData } from "@/lib/component-data";
import type { Engine } from "@/lib/preferences";
import { ByEngine } from "./by-engine";

const code = "font-mono text-[0.8125rem]";

export async function Install({ name }: { name: string }) {
  const { unavailable, brings, dependencies } = await getComponentData(name);
  const packages = (engine: Engine) => (
    <span className={code}>{dependencies[engine].join(", ") || "none"}</span>
  );
  return (
    <>
      {unavailable ? (
        <p>
          The CLI cannot add this component yet: {unavailable} Until then, copy it from the source
          below.
        </p>
      ) : (
        <ServerCodeBlock code={`bunx @hyle-ui/react add ${name}`} lang="bash" />
      )}
      <p>
        Packages: <ByEngine tailwind={packages("tailwind")} panda={packages("panda")} />.
        {brings.length > 0 ? (
          <>
            {" "}
            It also brings{" "}
            {brings.map((other, index) => (
              <span key={other}>
                {index > 0 ? ", " : ""}
                <Link href={`/docs/components/${other}`}>{other}</Link>
              </span>
            ))}
            .
          </>
        ) : null}
      </p>
    </>
  );
}

/** Variants and sizes, from the component's spec. */
export async function Options({ name }: { name: string }) {
  const { options } = await getComponentData(name);
  return (
    <div className="not-prose my-6 overflow-x-auto">
      <Table size="sm">
        <TableHead>
          <TableRow>
            <TableHeader>Prop</TableHeader>
            <TableHeader>Values</TableHeader>
            <TableHeader>Default</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {options.map(({ option, values, default: fallback }) => (
            <TableRow key={option}>
              <TableCell className={code}>{option}</TableCell>
              <TableCell className={code}>{values.join(" | ")}</TableCell>
              <TableCell className={code}>{fallback ?? "—"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

/** `Backticks` in a source comment, as code. */
function Comment({ children }: { children: string }) {
  return children
    .split("`")
    .map((text, index) => (index % 2 ? <code key={text}>{text}</code> : text));
}

/** What the component's file exports, described by its own comments. */
export async function Parts({ name }: { name: string }) {
  const { parts } = await getComponentData(name);
  return (
    <dl className="not-prose my-6 border-t border-border-subtle">
      {parts.map((part) => (
        <div
          key={part.name}
          className="grid gap-x-6 gap-y-1 border-b border-border-subtle py-3 sm:grid-cols-[14rem_1fr]"
        >
          <dt className={`${code} wrap-anywhere`}>{part.name}</dt>
          <dd className="text-sm text-fg-muted [&_code]:font-mono [&_code]:text-[0.8125rem] [&_code]:text-fg-default">
            {part.description ? <Comment>{part.description}</Comment> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** The files `hyle add` writes, for the engine the reader picked. */
export async function Source({ name }: { name: string }) {
  const { sources } = await getComponentData(name);
  const files = (engine: Engine) => (
    <Tabs
      className="rounded-l3"
      items={sources[engine].map((file) => file.path.split("/").at(-1) ?? "")}
    >
      {sources[engine].map((file) => (
        <Tab key={file.path} value={file.path.split("/").at(-1) ?? ""}>
          <ServerCodeBlock
            code={file.code}
            lang="tsx"
            codeblock={{ title: file.path, viewportProps: { className: "max-h-120" } }}
          />
        </Tab>
      ))}
    </Tabs>
  );
  return <ByEngine tailwind={files("tailwind")} panda={files("panda")} />;
}
