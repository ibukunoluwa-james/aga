import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { initiatives } from "@/content/initiatives";
import { news } from "@/content/posts";
import { resources } from "@/content/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["", "/about", "/initiatives", "/opportunity-desk", "/news", "/resources", "/partnerships", "/contact", "/newsletter", "/privacy", "/terms", "/cookies"];
  return [
    ...fixed,
    ...initiatives.map((i) => `/initiatives/${i.slug}`),
    ...news.map((p) => `/news/${p.slug}`),
    ...resources.map((r) => `/resources/${r.slug}`),
  ].map((path) => ({ url: `${site.url}${path}` }));
}
