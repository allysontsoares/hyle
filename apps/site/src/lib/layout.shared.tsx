import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

import { ThemePicker } from "@/components/theme-picker";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <span className="font-display text-xl font-semibold">hylē</span>,
      url: "/",
    },
    githubUrl: "https://github.com/allysontsoares/hyle",
    links: [
      { type: "main", on: "nav", url: "/docs", text: "Docs" },
      { type: "main", on: "nav", url: "/docs/components/button", text: "Components" },
      { type: "custom", on: "nav", secondary: true, children: <ThemePicker /> },
    ],
  };
}
