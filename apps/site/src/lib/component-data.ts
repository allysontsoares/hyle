import type { Engine } from "./preferences";

/** What a component page shows, written by `scripts/generate.ts`. */
export interface ComponentData {
  name: string;
  options: { option: string; values: string[]; default: string | null }[];
  parts: { name: string; description: string }[];
  /** Why the CLI cannot add it yet. */
  unavailable: string | null;
  /** Other components the CLI adds with it. */
  brings: string[];
  dependencies: Record<Engine, string[]>;
  sources: Record<Engine, { path: string; code: string }[]>;
}

export async function getComponentData(name: string): Promise<ComponentData> {
  const data = (await import(`../generated/components/${name}.json`)) as { default: ComponentData };
  return data.default;
}
