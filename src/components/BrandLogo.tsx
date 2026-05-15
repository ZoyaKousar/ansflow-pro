import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  showTagline?: boolean;
  variant?: "light" | "dark";
}

/**
 * Ans Climax brand logo — inspired by the storefront sign:
 * a diamond/square badge with concentric circle emblem,
 * serif "CLIMAX" wordmark with "Ans" prefix and tagline.
 */
export function BrandLogo({ className, showTagline = true, variant = "light" }: BrandLogoProps) {
  const ink = variant === "dark" ? "#F5EFE6" : "#6B2B1F";
  const sub = variant === "dark" ? "#D9C9B8" : "#8A6A52";
  const badgeFill = variant === "dark" ? "#1f1a17" : "#F5EFE6";
  const badgeStroke = variant === "dark" ? "#3a2e25" : "#E2D5C2";

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      {/* Emblem */}
      <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
        <rect
          x="3" y="3" width="58" height="58" rx="6"
          transform="rotate(45 32 32)"
          fill={badgeFill} stroke={badgeStroke} strokeWidth="1.5"
        />
        <g transform="translate(32 32)">
          <circle r="11" fill="none" stroke={ink} strokeWidth="1" opacity="0.55" />
          <circle r="8"  fill="none" stroke={ink} strokeWidth="1" opacity="0.7" />
          <circle r="5"  fill="none" stroke={ink} strokeWidth="1" opacity="0.85" />
          <circle r="2.2" fill="#C0392B" />
        </g>
      </svg>

      {/* Wordmark */}
      <div className="leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className="font-serif italic tracking-tight"
            style={{ color: sub, fontSize: "0.95rem", fontWeight: 500 }}
          >
            Ans
          </span>
          <span
            className="font-serif tracking-[0.08em]"
            style={{ color: ink, fontSize: "1.6rem", fontWeight: 700, lineHeight: 1 }}
          >
            CLIMAX
          </span>
        </div>
        {showTagline && (
          <div
            className="mt-1.5 flex items-center gap-2 font-sans"
            style={{ color: sub, fontSize: "0.62rem", letterSpacing: "0.12em" }}
          >
            <span style={{ flex: 1, height: 1, background: sub, opacity: 0.5 }} />
            <span className="uppercase">Home Appliance Experts</span>
            <span style={{ flex: 1, height: 1, background: sub, opacity: 0.5 }} />
          </div>
        )}
      </div>
    </div>
  );
}
