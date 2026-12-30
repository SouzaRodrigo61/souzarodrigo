import type { Metadata } from "next";
import { AdvisoryView } from "@/components/advisory-view";
import { buildAdvisoryMetadata } from "@/lib/seo";

export const metadata: Metadata = buildAdvisoryMetadata("en");

export default function ConsultoriaPageEn() {
  return <AdvisoryView locale="en" />;
}
