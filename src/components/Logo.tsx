export function LogoMark({ inverted = false, size = 44 }: { inverted?: boolean; size?: number }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-md ${inverted ? "bg-surface" : "bg-primary"}`}
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 18L10 12L14 15L20 6" stroke={inverted ? "#14213D" : "#F2A900"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 6H20V11" stroke="#F2A900" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
