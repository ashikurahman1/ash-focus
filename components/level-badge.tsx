'use client'

import React from 'react'
import { Trophy, Coins, Target, ShoppingBag } from 'lucide-react'
import { LEVEL_TITLES } from '@/lib/gamification'

interface LevelBadgeProps {
  level: number
  xp: number
  coins: number
  onOpenShop: () => void
  onOpenQuests: () => void
  onOpenLeaderboard: () => void
}

export function LevelBadge({
  level,
  xp,
  coins,
  onOpenShop,
  onOpenQuests,
  onOpenLeaderboard,
}: LevelBadgeProps) {
  // Level title resolution
  const levelTitle = LEVEL_TITLES[level] || `Focus Master (Lvl ${level})`
  const nextLevelXp = Math.pow(level, 2) * 100
  const prevLevelXp = Math.pow(level - 1, 2) * 100
  const xpCurrent = xp - prevLevelXp
  const xpNeeded = nextLevelXp - prevLevelXp
  const progressPercent = Math.min(100, Math.max(0, Math.round((xpCurrent / xpNeeded) * 100)))

  return (
    <div className="flex items-center gap-2">
      {/* Level & XP Widget */}
      <div
        onClick={onOpenLeaderboard}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-white/10 text-xs cursor-pointer hover:border-amber-500/40 transition-all shadow-md backdrop-blur-md"
        title="View Community Leaderboard"
      >
        <Trophy className="w-3.5 h-3.5 text-amber-400" />
        <div className="leading-none">
          <div className="flex items-center gap-1" suppressHydrationWarning>
            <span className="font-bold text-white text-[11px]">Lvl {level}</span>
            <span className="text-[10px] text-amber-300 font-medium hidden sm:inline">{levelTitle}</span>
          </div>
          <div className="w-16 h-1 bg-zinc-800 rounded-full mt-1 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
              suppressHydrationWarning
            />
          </div>
        </div>
      </div>

      {/* Focus Coins Counter */}
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-bold text-amber-300 shadow-md backdrop-blur-md">
        <Coins className="w-3.5 h-3.5 text-amber-400" />
        <span suppressHydrationWarning>{coins}</span>
      </div>

      {/* Quests Trigger Button */}
      <button
        onClick={onOpenQuests}
        className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-zinc-900/80 border border-white/10 text-xs font-semibold text-zinc-200 hover:text-white hover:bg-white/10 transition-colors shadow-sm"
        title="Daily Missions & Quests"
      >
        <Target className="w-3.5 h-3.5 text-emerald-400" />
        <span className="hidden sm:inline">Quests</span>
      </button>

      {/* In-App Shop Trigger Button */}
      <button
        onClick={onOpenShop}
        className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 font-bold text-xs hover:brightness-110 transition-all shadow-lg active:scale-95"
        title="Unlock Exclusive Themes & Sound Packs"
      >
        <ShoppingBag className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Shop</span>
      </button>
    </div>
  )
}
