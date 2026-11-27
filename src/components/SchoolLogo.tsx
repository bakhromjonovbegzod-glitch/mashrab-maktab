import React from 'react';

interface SchoolLogoProps {
  className?: string;
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({ className = 'w-10 h-10' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-label="Boborahim Mashrab maktabi logotipi"
    >
      <defs>
        <linearGradient id="bmGold" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#0B132B" />
      <path
        d="M32 8L52 16V31C52 43.5 43.4 52.7 32 56C20.6 52.7 12 43.5 12 31V16L32 8Z"
        stroke="url(#bmGold)"
        strokeWidth="2.5"
        fill="#132046"
      />
      <path
        d="M21 27C25 25 29 26 32 28.5C35 26 39 25 43 27V40C39 38.5 35 39.2 32 41.5C29 39.2 25 38.5 21 40V27Z"
        fill="#FFFFFF"
        fillOpacity="0.95"
      />
      <path d="M32 28.5V41.5" stroke="#0B132B" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M32 14L33.9 18.5L38.8 18.9L35.1 22.1L36.2 26.9L32 24.3L27.8 26.9L28.9 22.1L25.2 18.9L30.1 18.5L32 14Z"
        fill="url(#bmGold)"
      />
    </svg>
  );
};
