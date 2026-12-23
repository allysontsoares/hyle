import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { buildRegistry } from "../scripts/lib/registry";
import { DEFAULT_THEME } from "../shared/tokens/theme";
import { add } from "./add";
import { updatePandaConfig, wireGlobalCss } from "./engines";
import { init } from "./init";
import { defaultConfig, rewriteImports } from "./layout";
import { Project } from "./project";
import { ENGINES, loadRegistry, resolveComponents } from "./registry";

describe.each(ENGINES)("%s registry", (engine) => {
  it("is up to date with the source (run `bun run build:registry`)", () => {
    expect(loadRegistry(engine)).toEqual(buildRegistry(engine));
  });

  it("brings what a component imports, dependencies first", () => {
    const names = resolveComponents(loadRegistry(engine), ["menu"]).map((item) => item.name);
    expect(names.at(-1)).toBe("menu");
    expect(names).toEqual(expect.arrayContaining(["button", "scroll-area"]));
  });

  it("refuses unknown components", () => {
    expect(() => resolveComponents(loadRegistry(engine), ["nope"])).toThrow(/Unknown component/);
  });
});

describe("rewriteImports", () => {
  it("maps source paths to the consumer's layout", () => {
    const source = [
      `import { css } from "../../styled-system/css";`,
      `import type { A } from "../../../shared/spec/button.spec";`,
      `import { b } from "../button";`,
      `import { c } from "./c";`,
    ].join("\n");
    expect(
      rewriteImports(source, "panda/components/menu/menu.tsx", defaultConfig("panda", "src")),
    ).toBe(
      [
        `import { css } from "../../../styled-system/css";`,
        `import type { A } from "../spec/button.spec";`,
        `import { b } from "../button";`,
        `import { c } from "./c";`,
      ].join("\n"),
    );
  });

  it("maps the preset's folder import", () => {
    expect(
      rewriteImports(
        `import { x } from "../shared/tokens";`,
        "panda/preset-hyle.ts",
        defaultConfig("panda", ""),
      ),
    ).toBe(`import { x } from "./tokens";`);
  });
});

describe("wireGlobalCss", () => {
  const tailwind = defaultConfig("tailwind", "src");

  it("adds the theme after Tailwind, once", () => {
    const wired = wireGlobalCss(
      `@import "tailwindcss";\nbody {}\n`,
      "src/app/globals.css",
      tailwind,
    );
    expect(wired).toBe(`@import "tailwindcss";\n@import "../theme/theme.css";\nbody {}\n`);
    expect(wireGlobalCss(wired, "src/app/globals.css", tailwind)).toBe(wired);
  });

  it("layers an unlayered universal reset, once", () => {
    const panda = defaultConfig("panda", "");
    const wired = wireGlobalCss("* {\n  padding: 0;\n}\n", "app/globals.css", panda);
    expect(wired).toContain("@layer base {\n  * {\n    padding: 0;\n  }\n}");
    expect(wireGlobalCss(wired, "app/globals.css", panda)).toBe(wired);
  });
});

describe("in a project", () => {
  let project: Project;
  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    const root = mkdtempSync(path.join(tmpdir(), "hyle-"));
    writeFileSync(path.join(root, "package.json"), "{}");
    writeFileSync(path.join(root, "index.css"), "");
    project = new Project(root);
  });
  afterEach(() => {
    vi.restoreAllMocks();
    rmSync(project.root, { recursive: true });
  });

  const run = (theme = {}) =>
    init(project, { engine: "panda", css: undefined, theme, install: false });
  const button = (overwrite: boolean) =>
    add(project, ["button"], { all: false, overwrite, install: false });

  it("needs init before add", () => {
    expect(() => button(false)).toThrow(/hyle init/);
  });

  it("keeps edited files unless told to overwrite", () => {
    run();
    button(false);
    const file = "components/ui/button/button.tsx";
    const original = readFileSync(project.path(file), "utf8");
    writeFileSync(project.path(file), "// mine");
    button(false);
    expect(project.read(file)).toBe("// mine");
    button(true);
    expect(project.read(file)).toBe(original);
  });

  it("changes only the given theme options when run again", () => {
    run({ accentColor: "teal" });
    run({ borderRadius: "lg" });
    expect(project.config()?.theme).toEqual({
      ...DEFAULT_THEME,
      accentColor: "teal",
      borderRadius: "lg",
    });
    expect(project.read("panda.config.ts")).toMatch(/accentColor: "teal"[^}]*borderRadius: "lg"/);
  });
});

it("leaves a Panda config without the preset alone", () => {
  expect(updatePandaConfig("export default defineConfig({})", DEFAULT_THEME)).toBeUndefined();
});
