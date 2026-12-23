"use client";

import { SegmentGroup, SegmentGroupItem } from "@/components/ui/segment-group";
import { ENGINE_LABELS, setPreference, usePreferences, type Engine } from "@/lib/preferences";

const ENGINES: Engine[] = ["tailwind", "panda"];

/** Picks the engine of every demo, command and source on the site. */
export function EngineSwitch() {
  const { engine } = usePreferences();
  return (
    <SegmentGroup
      size="sm"
      orientation="horizontal"
      aria-label="CSS engine"
      value={engine}
      onValueChange={({ value }) => value && setPreference("engine", value as Engine)}
    >
      {ENGINES.map((value) => (
        <SegmentGroupItem key={value} value={value}>
          {ENGINE_LABELS[value]}
        </SegmentGroupItem>
      ))}
    </SegmentGroup>
  );
}
