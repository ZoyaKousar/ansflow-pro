import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  showTagline?: boolean;
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

/**
 * Ans Climax brand logo — diamond badge with "Ans" inside,
 * serif "CLIMAX" wordmark and "Home Appliance Experts" tagline.
 */
export function BrandLogo({
  className,
  showTagline = true,
  variant = "light",
  size = "md",
}: BrandLogoProps) {
  const ink = variant === "dark" ? "#F5EFE6" : "#6B2B1F";
  const sub = variant === "dark" ? "#D9C9B8" : "#8A6A52";
  const badgeFill = variant === "dark" ? "#1f1a17" : "#F5EFE6";
  const badgeStroke = variant === "dark" ? "#3a2e25" : "#E2D5C2";

  const dims = {
    sm: { box: "h-10 w-10", climax: "1.35rem", ans: "0.62rem", tagline: "0.55rem" },
    md: { box: "h-14 w-14", climax: "1.75rem", ans: "0.78rem", tagline: "0.62rem" },
    lg: { box: "h-20 w-20", climax: "2.6rem", ans: "1rem", tagline: "0.72rem" },
  }[size];

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      {/* Diamond emblem with "Ans" inside */}
      <svg viewBox="0 0 80 80" className={cn(dims.box, "shrink-0")} aria-hidden="true">
        <g transform="rotate(45 40 40)">
          <rect
            x="8" y="8" width="64" height="64" rx="6"
            fill={badgeFill} stroke={badgeStroke} strokeWidth="1.5"
          />
          <rect
            x="12" y="12" width="56" height="56" rx="4"
            fill="none" stroke={badgeStroke} strokeWidth="0.8" opacity="0.6"
          />
        </g>
        {/* Concentric arcs as backdrop */}
        <g transform="translate(40 40)" opacity="0.18">
          <circle r="22" fill="none" stroke={ink} strokeWidth="0.8" />
          <circle r="16" fill="none" stroke={ink} strokeWidth="0.8" />
          <circle r="10" fill="none" stroke={ink} strokeWidth="0.8" />
        </g>
        {/* "Ans" centered */}
        <text
          x="40" y="46"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="22"
          fill={ink}
        >
          Ans
        </text>
      </svg>

      {/* Wordmark */}
      <div className="leading-none">
        <span
          className="block font-serif tracking-[0.08em]"
          style={{ color: ink, fontSize: dims.climax, fontWeight: 700, lineHeight: 1 }}
        >
          CLIMAX
        </span>
        {showTagline && (
          <div
            className="mt-2 flex items-center gap-2 font-sans"
            style={{ color: sub, fontSize: dims.tagline, letterSpacing: "0.18em" }}
          >
            <span style={{ width: 14, height: 1, background: sub, opacity: 0.6 }} />
            <span className="uppercase">Home Appliance Experts</span>
            <span style={{ flex: 1, height: 1, background: sub, opacity: 0.6 }} />
          </div>
        )}
      </div>
    </div>
  );
}
