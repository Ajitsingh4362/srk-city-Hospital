import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "SRK City Hospital & Research Center, Dumra, Sitamarhi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Preview card shown when the site link is shared on WhatsApp, Facebook etc. */
export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public/images/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a3f3d", color: "white", padding: 70, fontFamily: "serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ display: "flex", background: "white", borderRadius: 999, padding: 10 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logoSrc} width={110} height={99} alt="" />
            </div>
            <div style={{ display: "flex", fontSize: 26, color: "#ee6c4d", letterSpacing: 4 }}>DUMRA · SITAMARHI · BIHAR</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, lineHeight: 1.05 }}>SRK City Hospital</div>
            <div style={{ fontSize: 44, color: "#d7ece8", marginTop: 8 }}>& Research Center</div>
          </div>
          <div style={{ display: "flex", gap: 16, fontSize: 28 }}>
            {["24×7 Emergency", "ICU & Ventilator", "Surgery", "Maternity"].map((t) => (
              <div key={t} style={{ display: "flex", border: "2px solid rgba(255,255,255,0.25)", borderRadius: 999, padding: "10px 24px" }}>{t}</div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", position: "absolute", right: -120, top: -120, width: 420, height: 420, borderRadius: 999, background: "#ee6c4d", opacity: 0.9 }} />
        <div style={{ display: "flex", position: "absolute", right: 70, top: 90, fontSize: 64, color: "white" }}>+</div>
      </div>
    ),
    size,
  );
}
