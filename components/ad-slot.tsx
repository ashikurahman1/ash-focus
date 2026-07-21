'use client'

import React from 'react'

interface AdSlotProps {
  position?: 'top' | 'bottom'
  isPro?: boolean
}

/**
 * Reserved High-Revenue Google AdSense Banner Container.
 * Automatically hidden for PRO users to ensure a 100% ad-free experience.
 */
export function AdSlot({ position = 'bottom', isPro = false }: AdSlotProps) {
  // 100% Ad-Free for PRO Users!
  if (isPro) return null

  return (
    <div className={`w-full px-4 ${position === 'top' ? 'py-2 my-1' : 'pb-6 pt-2'}`}>
      <div
        aria-label="Advertisement"
        className="mx-auto flex min-h-[90px] w-full max-w-3xl items-center justify-center rounded-2xl border border-dashed border-amber-500/30 bg-zinc-900/40 text-xs text-zinc-400 backdrop-blur-sm shadow-inner"
      >
        <div className="text-center space-y-1">
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
            Advertisement ({position.toUpperCase()} BANNER)
          </span>
          <p className="text-xs font-semibold text-zinc-400">
            Google AdSense Banner Area • Upgrade to <span className="text-amber-400 font-bold">PRO</span> for 100% Ad-Free Focus
          </p>
        </div>
      </div>
    </div>
  )
}
