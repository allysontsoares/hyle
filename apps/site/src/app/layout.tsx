import type { Metadata } from "next";
import { Commissioner } from "next/font/google";
import { RootProvider } from "fumadocs-ui/provider/next";

import { THEME_SCRIPT } from "@/lib/theme-script";
import "./global.css";

const commissioner = Commissioner({
  subsets: ["latin", "greek"],
  axes: ["FLAR", "VOLM"],
  variable: "--font-commissioner",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Hylē",
    default: "Hylē — Copy-paste React components for Panda CSS and Tailwind CSS",
  },
  description:
    "Copy-paste React components you own, styled with Panda CSS or Tailwind CSS. Identical in both.",
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={commissioner.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
