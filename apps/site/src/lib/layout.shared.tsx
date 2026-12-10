import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: "hylē", url: "/" },
    links: [{ type: "main", on: "nav", url: "/docs", text: "Docs" }],
  };
}
