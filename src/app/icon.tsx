import { ImageResponse } from "next/og";
import { brand, soraFonts } from "@/lib/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Loaded at module level, as the docs do, so the image stays static (built once, then cached).
const fonts = await soraFonts();

/** Tab icon. Tabs draw it at 16px, where three letters blur, so it carries the single "A": white on ink with a clay bar, like the Apple icon. */
export default function Icon() {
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
          background: brand.ink,
          color: brand.page,
          borderRadius: 14,
          fontFamily: "Sora",
          fontWeight: 700,
          fontSize: 46,
          lineHeight: 1,
        }}
      >
        <div style={{ display: "flex", marginTop: -4 }}>A</div>
        <div style={{ width: 30, height: 5, borderRadius: 3, background: brand.accent, marginTop: 3 }} />
      </div>
    ),
    { ...size, fonts },
  );
}
