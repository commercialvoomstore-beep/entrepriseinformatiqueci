'use client';

import React from 'react';

export default function ChristmasLogo({ src, alt, className = '', width, height, enabled = true, hatSize = 'w-7 h-7 sm:w-9 sm:h-9' }) {
  return (
    <span className="relative inline-block shrink-0">
      <img src={src} alt={alt} className={className} width={width} height={height} />
      {enabled && (
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          className={`absolute -top-2 -right-2 sm:-top-3 sm:-right-3 ${hatSize} drop-shadow-md rotate-[18deg] pointer-events-none`}
        >
          <path d="M8 46 C8 28 22 10 42 10 C50 10 56 16 58 24 C44 22 20 28 8 46 Z" fill="#dc2626" />
          <path d="M8 46 C20 40 44 36 58 40 L58 46 C44 42 20 44 8 50 Z" fill="#ffffff" />
          <circle cx="58" cy="22" r="7" fill="#ffffff" />
        </svg>
      )}
    </span>
  );
}
