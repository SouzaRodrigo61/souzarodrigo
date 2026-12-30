import type { Metadata } from "next";
import { AdvisoryView } from "@/components/advisory-view";
import { buildAdvisoryMetadata } from "@/lib/seo";

export const metadata: Metadata = buildAdvisoryMetadata("pt");

export default function ConsultoriaPagePt() {
  return <AdvisoryView locale="pt" />;
}
