import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc";

import { demos } from "@/generated/demos";
import { EngineSwitch } from "../engine-switch";
import { ByEngine } from "./by-engine";

function find(name: string) {
  const demo = demos[name];
  if (!demo) throw new Error(`Unknown demo ${name}`);
  return demo;
}

/** A demo alone, rendered by the engine the reader picked. */
export async function LiveDemo({ name }: { name: string }) {
  const demo = find(name);
  const [{ default: Tailwind }, { default: Panda }] = await Promise.all([
    demo.tailwind(),
    demo.panda(),
  ]);
  return <ByEngine tailwind={<Tailwind />} panda={<Panda />} />;
}

/** A live demo above its code. The page's first one also picks the engine. */
export function Demo({ name, controls = false }: { name: string; controls?: boolean }) {
  return (
    <div className="not-prose my-6 overflow-hidden rounded-l3 border border-border-subtle bg-bg-default leading-[1.5]">
      {controls ? (
        <div className="border-b border-border-subtle px-3 pt-2 *:-mb-px">
          <EngineSwitch />
        </div>
      ) : null}
      <div
        className={`flex items-center justify-center overflow-x-auto px-6 py-10 ${controls ? "min-h-64" : "min-h-44"}`}
      >
        <LiveDemo name={name} />
      </div>
      <ServerCodeBlock
        code={find(name).code}
        lang="tsx"
        codeblock={{
          className: "my-0 rounded-none border-0 border-t bg-bg-subtle shadow-none",
          viewportProps: { className: "max-h-96" },
        }}
      />
    </div>
  );
}
