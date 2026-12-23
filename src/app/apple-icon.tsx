import { ImageResponse } from "next/og";
import { brand, soraFonts } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Loaded at module level, as the docs do, so the image stays static (built once, then cached).
const fonts = await soraFonts();

/** Home-screen icon. iOS rounds the corners itself, so the square is full bleed. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          background: brand.ink,
          color: brand.page,
          fontFamily: "Sora",
          fontWeight: 700,
          fontSize: 60,
          letterSpacing: "0.02em",
        }}
      >
        <div style={{ display: "flex", lineHeight: 1 }}>AGA</div>
        <div style={{ width: 84, height: 7, borderRadius: 4, background: brand.accent }} />
      </div>
    ),
    { ...size, fonts },
  );
}
