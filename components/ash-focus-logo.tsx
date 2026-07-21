'use client'

import React from 'react'

interface AshFocusLogoProps {
  className?: string
  size?: number
  accentColor?: string
  animated?: boolean
}

export function AshFocusLogo({
  className = '',
  size = 32,
  accentColor = '#f59e0b', // Default amber
  animated = true,
}: AshFocusLogoProps) {
  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        <defs>
          {/* Gradient for outer focus ring */}
          <linearGradient id="ashRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="1" />
            <stop offset="50%" stopColor="#ec4899" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="ashGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Rotating Minimalist Focus Orbit Arc */}
        <circle
          cx="50"
          cy="50"
          r="42"
          stroke="url(#ashRingGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="210 50"
          filter="url(#ashGlow)"
          className={animated ? 'animate-[spin_8s_linear_infinite] origin-center' : ''}
          style={{ opacity: 0.95 }}
        />

        {/* Secondary Pulsing Focus Pulse Ring */}
        <circle
          cx="50"
          cy="50"
          r="47"
          stroke={accentColor}
          strokeWidth="1"
          strokeDasharray="4 8"
          className={animated ? 'animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] origin-center' : ''}
          style={{ opacity: 0.25 }}
        />

        {/* Minimalist Geometric 'A' Monogram */}
        <g filter="url(#ashGlow)">
          {/* Left leg of A */}
          <path
            d="M 50 22 L 28 74"
            stroke="white"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Right leg of A */}
          <path
            d="M 50 22 L 72 74"
            stroke="white"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Crossbar with glowing accent */}
          <path
            d="M 37 54 L 63 54"
            stroke={accentColor}
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>

        {/* Animated Apex Glowing Focus Gem */}
        <circle
          cx="50"
          cy="22"
          r="3.5"
          fill={accentColor}
          className={animated ? 'animate-pulse' : ''}
        />
      </svg>
    </div>
  )
}
