"use client";

import { Clipboard } from "@/components/ui/clipboard";
import { DEFAULTS, usePreferences, type Preferences } from "@/lib/preferences";

const THEME_FLAGS = ["accent", "gray", "radius"] as const satisfies (keyof Preferences)[];

/** The command that sets up the engine and theme the reader picked. */
export function InitCommand() {
  const preferences = usePreferences();
  const flags = THEME_FLAGS.filter((name) => preferences[name] !== DEFAULTS[name]).map(
    (name) => ` --${name} ${preferences[name]}`,
  );
  return (
    <Clipboard
      className="[&_input]:font-mono [&_input]:text-sm"
      value={`bunx @hyle-ui/react init --engine ${preferences.engine}${flags.join("")}`}
    />
  );
}
