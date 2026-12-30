import type { Metadata } from "next";
import { PortfolioShell } from "@/components/portfolio-shell";
import { buildHomeMetadata } from "@/lib/seo";

export const metadata: Metadata = buildHomeMetadata("en");

export default function EnglishHomePage() {
  return <PortfolioShell locale="en" />;
}
