/** Full-screen AGA cover shown for 2.5 seconds on the first load of a session, then faded away by CSS. */
export default function Loader() {
  return (
    <div
      aria-hidden="true"
      className="loader pointer-events-auto fixed inset-0 z-[200] flex items-center justify-center bg-ink"
    >
      <div className="loader-mark font-display font-bold leading-none tracking-[0.08em] text-page [margin-right:-0.08em] text-[clamp(72px,16vw,128px)]">
        AGA
      </div>
    </div>
  );
}
