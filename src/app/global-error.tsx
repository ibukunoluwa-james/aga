"use client";

/** Last-resort page if the root layout itself fails. It cannot rely on globals.css, so styles are inline. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#151412", color: "#f7f6f3", fontFamily: "system-ui, sans-serif" }}>
        <title>Something went wrong | AGA</title>
        <main style={{ maxWidth: 520, padding: 24, display: "flex", flexDirection: "column", gap: 20 }}>
          <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: "0.04em" }}>AGA</span>
          <h1 style={{ margin: 0, fontSize: 40, lineHeight: 1.1, letterSpacing: "-0.03em" }}>Something went wrong.</h1>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.55, color: "#d9d6cf" }}>The site failed to load. Please try again in a moment.</p>
          <button type="button" onClick={() => retry()} style={{ alignSelf: "flex-start", height: 52, padding: "0 28px", border: 0, borderRadius: 999, background: "#c4472d", color: "#fff", fontSize: 16, fontWeight: 600, cursor: "pointer" }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
