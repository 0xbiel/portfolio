import React from "react";

/**
 * Minimal pixel arrow glyph for buttons and links.
 */
export function PixelArrow({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="1" width="8" height="2" />
      <rect x="9" y="3" width="2" height="6" />
      <rect x="7" y="3" width="2" height="2" />
      <rect x="5" y="5" width="2" height="2" />
      <rect x="3" y="7" width="2" height="2" />
      <rect x="1" y="9" width="2" height="2" />
    </svg>
  );
}
