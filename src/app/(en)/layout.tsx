import type { Metadata, Viewport } from "next";
import { RootHtmlShell } from "@/components/root-html-shell";
import { SITE_URL } from "@/data/canonical";
import { buildHomeMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...buildHomeMetadata("en"),
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function EnRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootHtmlShell htmlLang="en">{children}</RootHtmlShell>;
}
