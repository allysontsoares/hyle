"use client";

import { useState } from "react";

import {
  ActionBar,
  ActionBarCloseTrigger,
  ActionBarContent,
  ActionBarSelection,
  ActionBarSeparator,
} from "@/components/ui/action-bar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const PROJECTS = ["Website", "Mobile app", "Brand guide"];

export default function Example() {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (project: string) =>
    setSelected((now) =>
      now.includes(project) ? now.filter((item) => item !== project) : [...now, project],
    );
  return (
    <div style={{ display: "grid", gap: 12 }}>
      {PROJECTS.map((project) => (
        <Checkbox
          key={project}
          checked={selected.includes(project)}
          onCheckedChange={() => toggle(project)}
        >
          {project}
        </Checkbox>
      ))}
      <ActionBar open={selected.length > 0} onOpenChange={({ open }) => !open && setSelected([])}>
        <ActionBarContent>
          <ActionBarSelection>{selected.length} selected</ActionBarSelection>
          <ActionBarSeparator />
          <Button size="sm" variant="ghost">
            Share
          </Button>
          <Button size="sm" variant="ghost" colorPalette="red">
            Delete
          </Button>
          <ActionBarSeparator />
          <ActionBarCloseTrigger />
        </ActionBarContent>
      </ActionBar>
    </div>
  );
}
