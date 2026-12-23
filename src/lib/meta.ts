import type { Metadata } from "next";
import { site } from "@/config/site";
import { OG_VERSION } from "@/lib/og";

/**
 * Per-page metadata with matching share tags. Tested on this Next version: a page that sets
 * openGraph loses the inherited opengraph-image, so the image is named here again, versioned
 * by OG_VERSION because the explicit URL has no content hash.
 */
export function pageMeta({
  title,
  description,
  path,
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  publishedTime?: string;
}): Metadata {
  const image = { url: `/opengraph-image?v=${OG_VERSION}`, width: 1200, height: 630, alt: site.name };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: publishedTime ? "article" : "website",
      siteName: site.name,
      title,
      description,
      url: path,
      images: [image],
      ...(publishedTime && { publishedTime }),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
