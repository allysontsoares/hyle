import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc";

import { demos } from "@/generated/demos";
import { EngineSwitch } from "../engine-switch";
import { ThemePicker } from "../theme-picker";
import { ByEngine } from "./by-engine";

/** A live demo, rendered by the engine the reader picked, above its code. */
export async function Demo({ name, controls = false }: { name: string; controls?: boolean }) {
  const demo = demos[name];
  if (!demo) throw new Error(`Unknown demo ${name}`);
  const [{ default: Tailwind }, { default: Panda }] = await Promise.all([
    demo.tailwind(),
    demo.panda(),
  ]);
  return (
    <div className="not-prose my-6 leading-[1.5] overflow-hidden rounded-l3 border border-border-subtle">
      {controls ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-4 py-2.5">
          <EngineSwitch />
          <ThemePicker />
        </div>
      ) : null}
      <div className="flex min-h-44 items-center justify-center overflow-x-auto bg-bg-canvas px-6 py-10">
        <ByEngine tailwind={<Tailwind />} panda={<Panda />} />
      </div>
      <ServerCodeBlock
        code={demo.code}
        lang="tsx"
        codeblock={{ className: "my-0 rounded-none border-0 border-t shadow-none" }}
      />
    </div>
  );
}
