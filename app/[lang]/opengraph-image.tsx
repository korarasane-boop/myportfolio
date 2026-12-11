import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "LadyCreAItive — Rasane KORA, creative web & mobile developer and AI motion designer";

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "fr" }];
}

// Image de partage (réseaux sociaux) aux couleurs du site.
export default async function OG({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const fr = lang === "fr";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(160deg,#140D0E,#241718 60%,#8E3B2D)", color: "#FDF5F2" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="110" height="88" viewBox="0 0 200 160">
            <path d="M62 6 L100 6 L62 100 C104 96,150 88,196 72 C166 108,118 138,14 150 Z" fill="#FDF5F2" />
            <path d="M108 6 L184 6 L172 34 L96 34 Z" fill="#FDF5F2" />
          </svg>
          <div style={{ display: "flex", fontSize: 88, letterSpacing: -2 }}>
            LadyCre<span style={{ color: "#F7D6CF", fontStyle: "italic" }}>AI</span>tive
          </div>
        </div>
        <div style={{ marginTop: 40, fontSize: 44, fontWeight: 700 }}>Rasane KORA</div>
        <div style={{ marginTop: 12, fontSize: 30, color: "#C9B3B0" }}>
          {fr ? "Développeuse web & mobile créative · Motion designer IA · Cotonou, Bénin" : "Creative web & mobile developer · AI motion designer · Cotonou, Benin"}
        </div>
      </div>
    ),
    size,
  );
}
