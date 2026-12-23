"use client";

import { Clipboard } from "@/components/ui/clipboard";
import { usePreferences } from "@/lib/preferences";
import { EngineSwitch } from "../engine-switch";

/** The command that starts everything, for the engine the reader picks. */
export function InstallCommand() {
  const { engine } = usePreferences();
  return (
    <div className="grid content-start gap-4">
      <div className="justify-self-start">
        <EngineSwitch />
      </div>
      <Clipboard
        className="[&_input]:font-mono"
        value={`bunx @hyle-ui/react init --engine ${engine}`}
      />
      <Clipboard className="[&_input]:font-mono" value="bunx @hyle-ui/react add button" />
    </div>
  );
}
