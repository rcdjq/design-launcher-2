import React from 'react';

interface CrownKeyholeEmblemProps {
  className?: string;
  size?: number;
}

/**
 * Original Final Mix PS2 Player emblem combining a warm-gold crown,
 * subtle starlight, and a keyhole portal motif — distinct from official branding.
 */
export const CrownKeyholeEmblem: React.FC<CrownKeyholeEmblemProps> = ({
  className = '',
  size = 32,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Final Mix PS2 Player Crown and Keyhole Portal Emblem"
    >
      <defs>
        <linearGradient id="fmGoldGrad" x1="12" y1="8" x2="52" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6DC97" />
          <stop offset="50%" stopColor="#E6B95C" />
          <stop offset="100%" stopColor="#B88024" />
        </linearGradient>
        <radialGradient id="fmPortalGlow" cx="50%" cy="42%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#E6B95C" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#4E3A7E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle outer twilight ring */}
      <circle cx="32" cy="34" r="28" stroke="url(#fmGoldGrad)" strokeOpacity="0.22" strokeWidth="1" />

      {/* Crown top motif */}
      <path
        d="M17 24L13 13L23.5 18.5L32 8L40.5 18.5L51 13L47 24H17Z"
        stroke="url(#fmGoldGrad)"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="url(#fmGoldGrad)"
        fillOpacity="0.16"
      />
      <circle cx="32" cy="7.5" r="1.8" fill="#F6DC97" />
      <circle cx="13" cy="12" r="1.4" fill="#E6B95C" />
      <circle cx="51" cy="12" r="1.4" fill="#E6B95C" />

      {/* Soft white portal light inside keyhole */}
      <circle cx="32" cy="37" r="11" fill="url(#fmPortalGlow)" />

      {/* Keyhole portal frame */}
      <path
        d="M32 27C26.477 27 22 31.477 22 37C22 40.525 23.826 43.623 26.582 45.402L24.2 55.5H39.8L37.418 45.402C40.174 43.623 42 40.525 42 37C42 31.477 37.523 27 32 27Z"
        stroke="url(#fmGoldGrad)"
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="#060A18"
        fillOpacity="0.72"
      />

      {/* Four-point star inside portal */}
      <path
        d="M32 31.5L33.35 35.65L37.5 37L33.35 38.35L32 42.5L30.65 38.35L26.5 37L30.65 35.65L32 31.5Z"
        fill="#F4F6FC"
      />
    </svg>
  );
};
