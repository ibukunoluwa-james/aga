import type { CoverTone } from "@/components/Art";
import type { Post } from "@/content/posts";
import { resources, type Resource } from "@/content/resources";

export type CoverSpec = { tone: CoverTone; label: string; mark: string; progress: number };

const guideTones: CoverTone[] = ["soft", "ink", "clay"];

/** A guide's cover: numbered in reading order, tones cycling so a row of three never repeats. */
export function guideCover(r: Resource): CoverSpec {
  const i = Math.max(0, resources.findIndex((x) => x.slug === r.slug));
  return { tone: guideTones[i % 3], label: r.category, mark: String(i + 1).padStart(2, "0"), progress: ((i % 6) + 1) / 6 };
}

/** A news post's cover: the category as its label, month and year as its mark ("Dec ’26"). */
export function postCover(p: Post, tone: CoverTone = "ink"): CoverSpec {
  const d = new Date(p.date);
  const month = d.toLocaleDateString("en-GB", { month: "short" });
  return { tone, label: p.category, mark: `${month} \u2019${String(d.getFullYear()).slice(2)}`, progress: (d.getMonth() + 1) / 12 };
}

/** Rough reading time for a block of text, at about 200 words a minute. */
export function readingTime(text: string) {
  const words = text.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}
