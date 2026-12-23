import { getComponentData } from "@/lib/component-data";

const REPOSITORY = "https://github.com/allysontsoares/hyle/tree/main/packages/ui";

/** Where a component's behavior and files come from, under the page title. */
export async function ComponentLinks({ name }: { name: string }) {
  const { dependencies } = await getComponentData(name);
  const uses = (scope: string) => dependencies.tailwind.some((item) => item.startsWith(scope));
  const links = [
    uses("@kenos-ui/") && { label: "Kenos UI", href: "https://kenos-ui.vercel.app/" },
    uses("@ark-ui/") && { label: "Ark UI", href: "https://ark-ui.com/" },
    { label: "Tailwind source", href: `${REPOSITORY}/tailwind/components/${name}` },
    { label: "Panda source", href: `${REPOSITORY}/panda/components/${name}` },
  ].filter((link) => link !== false);
  return (
    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {links.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            className="text-fg-muted underline decoration-border-default underline-offset-4 hover:text-fg-default"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
