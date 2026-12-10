"use client";

import { useState } from "react";

export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const link = "rounded-full border border-indigo px-3 py-1.5 text-sm font-medium text-indigo hover:bg-indigo hover:text-white";
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Share this page">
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
  );
}
