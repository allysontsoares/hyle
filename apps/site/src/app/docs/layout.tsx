import { DocsLayout } from "fumadocs-ui/layouts/notebook";

import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";

export default function Layout({ children }: LayoutProps<"/docs">) {
  const { nav, ...options } = baseOptions();
  return (
    <DocsLayout
      tree={source.getPageTree()}
      {...options}
      // The tabs below the bar already lead to these pages.
      links={options.links?.filter((link) => link.type === "custom")}
      nav={{ ...nav, mode: "top" }}
      tabMode="navbar"
      sidebar={{ collapsible: false }}
    >
      {children}
    </DocsLayout>
  );
}
