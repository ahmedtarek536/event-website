import React from "react";

interface NccLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Crisp vector rendition of the official NCC Global Events logo:
 * - Interlocking geometric N (navy/white + deep crimson)
 * - Bold geometric CC (navy/white + deep crimson)
 * - "GLOBAL EVENTS" tracked-out uppercase subtitle
 */
export function NccLogo({ variant = "light", className = "" }: NccLogoProps) {
  const primaryColor = variant === "light" ? "#0B2240" : "#FFFFFF";
  const redColor = variant === "light" ? "#8F111A" : "#D63440";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="162"
        height="48"
        viewBox="0 0 270 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="NCC Global Events"
        className="h-10 w-auto sm:h-11"
      >
        {/* Interlocking Geometric N - Left Navy Half */}
        <path
          d="M10 66V10L49 34V47L21 29.5V66H10Z"
          fill={primaryColor}
        />
        {/* Interlocking Geometric N - Right Crimson Half */}
        <path
          d="M66 15V72L27 48V35L55 52.5V15H66Z"
          fill={redColor}
        />

        {/* Bold Geometric First C (Navy / White on dark) */}
        <text
          x="77"
          y="53"
          fill={primaryColor}
          fontFamily="var(--font-plus-jakarta), Arial Black, sans-serif"
          fontWeight="900"
          fontSize="50"
          letterSpacing="-2"
        >
          C
        </text>

        {/* Bold Geometric Second C (Crimson) */}
        <text
          x="114"
          y="53"
          fill={redColor}
          fontFamily="var(--font-plus-jakarta), Arial Black, sans-serif"
          fontWeight="900"
          fontSize="50"
          letterSpacing="-2"
        >
          C
        </text>

        {/* Subtitle: GLOBAL EVENTS */}
        <text
          x="79"
          y="71"
          fill={redColor}
          fontFamily="var(--font-plus-jakarta), Arial, sans-serif"
          fontWeight="800"
          fontSize="13.5"
          letterSpacing="2.2"
        >
          GLOBAL EVENTS
        </text>
      </svg>
    </div>
  );
}
