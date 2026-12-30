import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import { buildRootJsonLd } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const rootJsonLd = buildRootJsonLd();

export function RootHtmlShell({
  htmlLang,
  children,
}: {
  htmlLang: "pt-BR" | "en";
  children: React.ReactNode;
}) {
  return (
    <html lang={htmlLang}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[#09090b] font-sans text-zinc-100 antialiased selection:bg-emerald-500/20 selection:text-emerald-200`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
