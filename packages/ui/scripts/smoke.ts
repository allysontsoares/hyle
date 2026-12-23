/**
 * End-to-end check of the packed CLI in clean Next.js apps: `init`, `add --all`, `next build`.
 * The apps stay in the printed folder, to be opened afterwards.
 *
 *   bun scripts/smoke.ts [folder]
 */
import { mkdirSync, mkdtempSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { ENGINES, loadRegistry, PACKAGE_ROOT, type Engine } from "../cli/registry";

interface App {
  name: string;
  engine: Engine;
  flags: string[];
  /** Folder with `app/`. */
  src: string;
}

const APPS: App[] = [
  { name: "panda", engine: "panda", flags: ["--no-tailwind", "--no-src-dir"], src: "." },
  { name: "tailwind", engine: "tailwind", flags: ["--tailwind", "--src-dir"], src: "src" },
  { name: "tailwind-new", engine: "tailwind", flags: ["--no-tailwind", "--src-dir"], src: "src" },
];

const root = process.argv[2]
  ? path.resolve(process.argv[2])
  : mkdtempSync(path.join(tmpdir(), "hyle-smoke-"));
mkdirSync(root, { recursive: true });

async function run(label: string, cwd: string, command: string[]): Promise<void> {
  const [name = "", ...args] = command;
  const child = Bun.spawn([Bun.which(name) ?? name, ...args], {
    cwd,
    stdin: "ignore",
    stdout: "pipe",
    stderr: "pipe",
  });
  const [out, err, code] = await Promise.all([
    new Response(child.stdout).text(),
    new Response(child.stderr).text(),
    child.exited,
  ]);
  if (code !== 0) throw new Error(`${label}: ${command.join(" ")}\n${out}\n${err}`);
}

/** A page that renders buttons and pulls every component into the build. */
function page(engine: Engine): string {
  const names = loadRegistry(engine)
    .components.filter((item) => !item.unavailable)
    .map((item) => item.name);
  const alias = (name: string) => `All${name.replace(/-/g, "")}`;
  return `${names.map((n) => `import * as ${alias(n)} from "../components/ui/${n}";`).join("\n")}

const all = [${names.map(alias).join(", ")}];

export default function Page() {
  return (
    <main style={{ padding: 24 }} data-components={all.length}>
      <Allbutton.Button>Solid</Allbutton.Button>
      <Allbutton.Button variant="outline">Outline</Allbutton.Button>
      <Allbutton.Button colorPalette="red">Red</Allbutton.Button>
    </main>
  );
}
`;
}

async function smoke({ name, engine, flags, src }: App, cli: string): Promise<void> {
  const cwd = path.join(root, name);
  const create = ["bunx", "create-next-app@latest", name, "--ts", "--app", "--yes", ...flags];
  await run(name, root, [...create, "--no-eslint", "--use-npm", "--skip-install", "--disable-git"]);
  await run(name, cwd, ["bun", cli, "init", "--engine", engine]);
  await run(name, cwd, ["bun", cli, "add", "--all"]);
  writeFileSync(path.join(cwd, src, "app/page.tsx"), page(engine));
  await run(name, cwd, ["npm", "run", "build"]);
}

// Installed from the tarball, so a file or dependency missing from the package shows up.
const cliDir = path.join(root, "cli");
mkdirSync(cliDir);
writeFileSync(path.join(cliDir, "package.json"), "{}");
await run("pack", PACKAGE_ROOT, ["bun", "pm", "pack", "--destination", cliDir]);
const tarball = readdirSync(cliDir).find((file) => file.endsWith(".tgz")) ?? "";
await run("cli", cliDir, ["bun", "add", `./${tarball}`]);
const cli = path.join(cliDir, "node_modules/@hyle-ui/react/cli/bin.ts");

console.log(`Apps in ${root} (${ENGINES.join(", ")})`);
const results = await Promise.allSettled(APPS.map((app) => smoke(app, cli)));
results.forEach((result, index) => {
  const { name } = APPS[index] as App;
  if (result.status === "fulfilled") console.log(`ok    ${name}`);
  else {
    console.error(`FAIL  ${name}\n${result.reason}`);
    process.exitCode = 1;
  }
});
