import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Brand colours for generated images (they can't read the CSS tokens). */
export const brand = {
  ink: "#151412",
  page: "#F7F6F3",
  warm: "#D9D6CF",
  stone: "#8B877F",
  accent: "#C4472D",
  claySoft: "#E58A73",
};

const dir = join(process.cwd(), "src/assets/fonts");

/** Sora, as static woff files: next/og cannot use variable fonts or woff2. */
export async function soraFonts() {
  const [semi, bold] = await Promise.all([readFile(join(dir, "Sora-SemiBold.woff")), readFile(join(dir, "Sora-Bold.woff"))]);
  return [
    { name: "Sora", data: semi, weight: 600 as const, style: "normal" as const },
    { name: "Sora", data: bold, weight: 700 as const, style: "normal" as const },
  ];
}

/**
 * Bump when the share card's design changes. Share caches (WhatsApp, LinkedIn, Facebook) key on the
 * image URL, and pages that name the image explicitly lose the automatic content hash.
 */
export const OG_VERSION = "4";
