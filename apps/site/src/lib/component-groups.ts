import type { ReactNode } from "react";

import { source } from "./source";

export interface ComponentGroup {
  name: ReactNode;
  links: { slug: string; title: string; description: string; url: string }[];
}

/** The component pages under the sidebar's own headings, so every list of them agrees. */
export function componentGroups(): ComponentGroup[] {
  const folder = source
    .getPageTree()
    .children.find((node) => node.type === "folder" && node.name === "Components");
  const groups: ComponentGroup[] = [];
  for (const node of folder?.type === "folder" ? folder.children : []) {
    if (node.type === "separator") groups.push({ name: node.name, links: [] });
    else if (node.type === "page") {
      const slug = node.url.split("/").at(-1) ?? "";
      const page = source.getPage(["components", slug]);
      if (!page) continue;
      groups.at(-1)?.links.push({
        slug,
        title: page.data.title,
        description: page.data.description ?? "",
        url: node.url,
      });
    }
  }
  return groups;
}
