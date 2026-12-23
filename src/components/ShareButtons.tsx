"use client";

import { useEffect, useState } from "react";
import { btnClass } from "@/components/ui";

export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const [canShare, setCanShare] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const link = btnClass("outline", "sm");

  // The phone's own share sheet, where the browser has one. Checked after mount to keep server and client HTML equal.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading a browser capability once on mount
    setCanShare(typeof navigator.share === "function");
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
    setTimeout(() => setCopied("idle"), 2500);
  }

  return (
    <div className="flex flex-col gap-3 border-t border-hair pt-6">
      <span className="text-[13px] font-semibold uppercase tracking-[0.1em] text-grey">Share</span>
      <div className="flex flex-wrap gap-2.5">
        {canShare && (
          <button type="button" className={btnClass("dark", "sm")} onClick={() => navigator.share({ title, url }).catch(() => {})}>
            Share…
          </button>
        )}
        <a className={link} target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${t}%20${u}`}>
          WhatsApp<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a className={link} target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?text=${t}&url=${u}`}>
          X<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a className={link} target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`}>
          LinkedIn<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <button type="button" className={link} onClick={copy}>
          {copied === "done" ? "Link copied ✓" : copied === "failed" ? "Copy failed" : "Copy link"}
        </button>
      </div>
      <span role="status" className="sr-only">
        {copied === "done" ? "Link copied to clipboard" : copied === "failed" ? "Could not copy the link" : ""}
      </span>
    </div>
  );
}
