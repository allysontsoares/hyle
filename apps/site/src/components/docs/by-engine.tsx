"use client";

import type { ReactNode } from "react";

import { usePreferences, type Engine } from "@/lib/preferences";

/** Shows the version for the engine the reader picked. */
export function ByEngine(versions: Record<Engine, ReactNode>) {
  const { engine } = usePreferences();
  return versions[engine];
}
