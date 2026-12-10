import type { Metadata } from "next";
import { RootProvider } from "fumadocs-ui/provider/next";
import "./global.css";

export const metadata: Metadata = {
  title: {
    template: "%s | Hylē",
    default: "Hylē — Copy-paste React components on Park UI tokens",
  },
  description:
    "Copy-paste React components with Park UI tokens and Radix Colors, styled with Panda CSS or Tailwind CSS.",
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
