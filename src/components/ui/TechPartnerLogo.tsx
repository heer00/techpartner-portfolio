import { cn } from "@/lib/utils";

interface TechPartnerLogoProps {
  className?: string;
  showWordmark?: boolean;
  compact?: boolean;
}

/**
 * Custom geometric TechPartner studio mark:
 * Three interlocking angled segments representing the three-member studio.
 */
export function TechPartnerLogo({
  className,
  showWordmark = true,
  compact = false,
}: TechPartnerLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width={compact ? 24 : 28}
        height={compact ? 24 : 28}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="8"
          fill="#15151A"
          stroke="#303038"
          strokeWidth="1.2"
        />
        {/* Three connected nodes representing the 3-member studio */}
        <path
          d="M8 10.5H24V13.8H17.7V23H14.3V13.8H8V10.5Z"
          fill="#F2F0EA"
        />
        <circle cx="9.8" cy="21.4" r="2.6" fill="#A5F36B" />
        <rect x="20.4" y="18.8" width="3.8" height="4.2" rx="1" fill="#A5F36B" fillOpacity="0.8" />
      </svg>
      {showWordmark && (
        <span
          className={cn(
            "font-display font-semibold tracking-[-0.03em] text-[#F2F0EA]",
            compact ? "text-[15px]" : "text-[17px]"
          )}
        >
          Tech<span className="text-[#A5F36B]">Partner</span>
        </span>
      )}
    </span>
  );
}
