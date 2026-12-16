"use client";

import { useState } from "react";

export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const link = "flex h-11 items-center rounded-full border border-ink bg-transparent px-[18px] text-sm font-semibold";
  return (
    <div className="flex flex-col gap-3 border-t border-hair pt-6">
      <span className="text-[13px] font-semibold uppercase tracking-[0.1em] text-grey">Share</span>
      <div className="flex flex-wrap gap-2.5" aria-label="Share this page">
      <a className={link} target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${t}%20${u}`}>WhatsApp</a>
      <a className={link} target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?text=${t}&url=${u}`}>X</a>
      <a className={link} target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`}>LinkedIn</a>
      <button
        type="button"
        className={link}
        onClick={async () => {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
      >
        {copied ? "Copied" : "Copy link"}
      </button>
      </div>
    </div>
  );
}
