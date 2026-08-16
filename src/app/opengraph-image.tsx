import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social share card.
 *
 * Layout is a deliberate placeholder — this exists so the pipeline is wired and
 * `og:image` resolves rather than 404s. Restyle freely when the design lands.
 *
 * Satori rasterises the text itself and cannot read woff2, so this loads the
 * original Recoleta TTF rather than the web build used by `next/font`.
 */
const recoletaSemiBold = await readFile(
  join(process.cwd(), "src/fonts/recoleta/Recoleta-SemiBold.ttf"),
);

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        // Satori has no CSS variables, so the palette is inlined here: canvas,
        // ink, and muted for the line underneath.
        background: "#f7f5ef",
        color: "#0c0c0c",
      }}
    >
      <div style={{ fontFamily: "Recoleta", fontSize: 88, letterSpacing: -2 }}>
        {siteConfig.name}
      </div>
      <div style={{ marginTop: 24, fontSize: 36, color: "#6e6a5e" }}>
        {siteConfig.description}
      </div>
    </div>,
    {
      ...size,
      fonts: [
        {
          name: "Recoleta",
          data: recoletaSemiBold,
          style: "normal",
          weight: 600,
        },
      ],
    },
  );
}
