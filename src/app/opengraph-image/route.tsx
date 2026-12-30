import { ImageResponse } from "next/og";
import { CANONICAL_PROFILE } from "@/data/canonical";

export const dynamic = "force-static";

const SIZE = { width: 1200, height: 630 };

export function GET() {
  const { identity, positioning } = CANONICAL_PROFILE;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#050507",
          color: "#fafafa",
          fontFamily: "system-ui, -apple-system, sans-serif",
          borderTop: "4px solid #10b981",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#a1a1aa",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: "#10b981",
              }}
            />
            <span style={{ color: "#e4e4e7", fontWeight: 600 }}>
              {identity.location.display.en}
            </span>
          </div>
          <div style={{ color: "#71717a" }}>souzarodrigo.com.br</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              letterSpacing: -3.2,
              lineHeight: 1.02,
              color: "#fafafa",
            }}
          >
            {identity.displayName}
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 500,
              letterSpacing: -0.8,
              lineHeight: 1.3,
              color: "#d4d4d8",
              maxWidth: 980,
            }}
          >
            {positioning.primaryHeadline.en}
          </div>
          <div
            style={{
              fontSize: 23,
              color: "#a1a1aa",
              lineHeight: 1.45,
              maxWidth: 980,
            }}
          >
            Caixa · Banco do Brasil · PagSeguro · Natura · B2B2C Mobile SDKs ·
            Full-Stack &amp; Rust
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 24,
            fontSize: 21,
            color: "#a1a1aa",
          }}
        >
          <div>10+ years · Swift · Flutter · React Native · Java · Node.js · Rust</div>
          <div style={{ color: "#34d399", fontWeight: 600 }}>
            PT-BR &amp; EN · Verified Evidence
          </div>
        </div>
      </div>
    ),
    { ...SIZE },
  );
}
