/* ------------------------------------------------------------------ */
/*  Placeholder brand mark: three overlapping angled bars — a dynamic   */
/*  speed-bolt built from motion. Uses currentColor so it flips         */
/*  between light (linen) and dark (ink) nav states.                    */
/* ------------------------------------------------------------------ */
export default function LogoMark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="4"
        y="40"
        width="18"
        height="11"
        rx="2"
        transform="rotate(-35 13 45.5)"
      />
      <rect
        x="18"
        y="26"
        width="22"
        height="11"
        rx="2"
        transform="rotate(-35 29 31.5)"
      />
      <rect
        x="32"
        y="12"
        width="26"
        height="11"
        rx="2"
        transform="rotate(-35 45 17.5)"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Wordmark wrapper                                                   */
/*  variant="inline"  → single-line mark for the nav                   */
/*  variant="stacked" → SHREEM over SPORTS for footer / large usage    */
/* ------------------------------------------------------------------ */
export function Brand({ variant = "inline", className = "" }) {
  if (variant === "stacked") {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <LogoMark className="h-10 w-10 shrink-0" />
        <div className="leading-none">
          <p className="font-display text-2xl uppercase tracking-tight">
            Shreem
          </p>
          <p className="mt-1 font-display text-[0.6rem] uppercase tracking-[0.42em] text-tangerine">
            Sports
          </p>
        </div>
      </div>
    );
  }

  return (
    <a href="#top" className={`group flex items-center gap-2 ${className}`}>
      <LogoMark className="h-8 w-8 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-6" />
      <span className="font-display text-[1.35rem] uppercase tracking-tight leading-none">
        Shreem<span className="text-tangerine">Sports</span>
      </span>
    </a>
  );
}
