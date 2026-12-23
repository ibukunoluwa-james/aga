import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { brand, soraFonts } from "@/lib/og";

export const alt = `${site.name}: accelerating potential, expanding access, enabling impact`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Loaded at module level, as the docs do, so the image stays static (built once, then cached).
const fonts = await soraFonts();

const C = 260; // dial centre in its 520 box
const R = 200;
const CIRC = 2 * Math.PI * R;
const rd = (n: number) => Math.round(n * 100) / 100;

/** The "How AGA helps" dial, a third of the way round, as the card's motif. */
function Dial() {
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const a = -Math.PI / 2 + (i / 60) * 2 * Math.PI;
    const major = i % 10 === 0;
    const r1 = R + 10;
    const r2 = R + (major ? 34 : 20);
    return (
      <line
        key={i}
        x1={rd(C + r1 * Math.cos(a))}
        y1={rd(C + r1 * Math.sin(a))}
        x2={rd(C + r2 * Math.cos(a))}
        y2={rd(C + r2 * Math.sin(a))}
        stroke={i <= 20 ? brand.page : major ? brand.stone : "#3A3733"}
        strokeWidth={major ? 4 : 2.5}
        strokeLinecap="round"
      />
    );
  });
  const end = -Math.PI / 2 + (1 / 3) * 2 * Math.PI;
  return (
    <svg width="520" height="520" viewBox="0 0 520 520">
      <circle cx={C} cy={C} r={R} fill="none" stroke="#3A3733" strokeWidth="3" />
      {ticks}
      <circle
        cx={C} cy={C} r={R} fill="none" stroke={brand.accent} strokeWidth="10" strokeLinecap="round"
        strokeDasharray={`${rd(CIRC / 3)} ${rd(CIRC)}`} transform={`rotate(-90 ${C} ${C})`}
      />
      <circle cx={rd(C + R * Math.cos(end))} cy={rd(C + R * Math.sin(end))} r="14" fill={brand.accent} stroke={brand.ink} strokeWidth="5" />
    </svg>
  );
}

/** Share card used site-wide. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: brand.ink, color: brand.page, fontFamily: "Sora" }}>
        <div style={{ position: "absolute", right: -110, top: 55, display: "flex" }}>
          <Dial />
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "68px 80px", width: 980 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700, letterSpacing: "0.04em" }}>
            AGA
            <div style={{ width: 1.5, height: 26, background: "#3A3733" }} />
            <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: "0.14em", color: brand.warm }}>AFRICAN GENIUS ACCELERATOR</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 58, fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.035em", whiteSpace: "nowrap" }}>
              <span>Accelerating potential.</span>
              <span style={{ color: brand.claySoft }}>Expanding access.</span>
              <span>Enabling impact.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, fontWeight: 600, color: brand.warm, whiteSpace: "nowrap" }}>
              <div style={{ width: 12, height: 12, borderRadius: 6, background: brand.accent }} />
              Opportunities for young Africans, shared first on WhatsApp
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
