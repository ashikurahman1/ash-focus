'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CloudRain, Coffee, Sparkles, Trees, Lock, Sun, Moon, Zap, Sunset, Terminal, Compass } from 'lucide-react'

export type EnvironmentId =
  | 'cyberpunk-rain'
  | 'pixel-cafe'
  | 'space-nebula'
  | 'forest-cabin'
  | 'tokyo-rain'
  | 'sunset-beach'
  | 'matrix-code'
  | 'aurora-borealis'

export interface EnvironmentOption {
  id: EnvironmentId
  name: string
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>
  gradient: string
  accentColor: string
}

export const ENVIRONMENTS: EnvironmentOption[] = [
  {
    id: 'cyberpunk-rain',
    name: 'Cyberpunk Rain',
    icon: CloudRain,
    gradient: 'from-cyan-900/40 via-purple-950/60 to-slate-950',
    accentColor: '#06b6d4',
  },
  {
    id: 'pixel-cafe',
    name: 'Cozy Pixel Cafe',
    icon: Coffee,
    gradient: 'from-amber-950/50 via-stone-900/70 to-zinc-950',
    accentColor: '#f59e0b',
  },
  {
    id: 'space-nebula',
    name: 'Space Nebula',
    icon: Sparkles,
    gradient: 'from-indigo-950/60 via-purple-950/70 to-black',
    accentColor: '#a855f7',
  },
  {
    id: 'forest-cabin',
    name: 'Forest Cabin',
    icon: Trees,
    gradient: 'from-emerald-950/50 via-teal-950/60 to-zinc-950',
    accentColor: '#10b981',
  },
  {
    id: 'tokyo-rain',
    name: 'Tokyo Rain',
    icon: Zap,
    gradient: 'from-fuchsia-950/60 via-pink-950/70 to-zinc-950',
    accentColor: '#ec4899',
  },
  {
    id: 'sunset-beach',
    name: 'Sunset Beach',
    icon: Sunset,
    gradient: 'from-orange-950/60 via-rose-950/70 to-zinc-950',
    accentColor: '#f97316',
  },
  {
    id: 'matrix-code',
    name: 'Matrix Code',
    icon: Terminal,
    gradient: 'from-green-950/70 via-emerald-950/80 to-black',
    accentColor: '#22c55e',
  },
  {
    id: 'aurora-borealis',
    name: 'Aurora Sky',
    icon: Compass,
    gradient: 'from-teal-950/70 via-indigo-950/80 to-black',
    accentColor: '#14b8a6',
  },
]

interface EnvironmentSelectorProps {
  currentEnv: EnvironmentId
  onSelectEnv: (env: EnvironmentId) => void
  unlockedThemes?: string[]
  onOpenShop?: () => void
}

export function EnvironmentSelector({
  currentEnv,
  onSelectEnv,
  unlockedThemes = ['cyberpunk-rain', 'pixel-cafe', 'space-nebula', 'forest-cabin'],
  onOpenShop,
}: EnvironmentSelectorProps) {
  const [isTimeSync, setIsTimeSync] = useState(false)

  // Live Time Sync effect (Day vs Night lighting auto switch)
  useEffect(() => {
    if (!isTimeSync) return

    const updateSyncTheme = () => {
      const hour = new Date().getHours()
      if (hour >= 18 || hour < 6) {
        // Night Mode -> Cyberpunk Rain or Space Nebula
        onSelectEnv('cyberpunk-rain')
      } else {
        // Day Mode -> Cozy Pixel Cafe or Forest Cabin
        onSelectEnv('pixel-cafe')
      }
    }

    updateSyncTheme()
    const timer = setInterval(updateSyncTheme, 60000)
    return () => clearInterval(timer)
  }, [isTimeSync, onSelectEnv])

  return (
    <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-zinc-900/70 border border-white/10 backdrop-blur-xl shadow-lg max-w-full overflow-x-auto">
      {/* Auto-Time Sync Toggle */}
      <button
        onClick={() => setIsTimeSync((prev) => !prev)}
        title={isTimeSync ? 'Disable Auto Time Sync' : 'Enable Live Time/Weather Sync'}
        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
          isTimeSync
            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
            : 'text-zinc-400 hover:text-white hover:bg-white/5'
        }`}
      >
        {isTimeSync ? <Moon className="w-3.5 h-3.5 text-amber-400 animate-pulse" /> : <Sun className="w-3.5 h-3.5" />}
        <span className="hidden md:inline">{isTimeSync ? 'Auto Sync ON' : 'Time Sync'}</span>
      </button>

      <div className="w-px h-4 bg-white/10 flex-shrink-0" />

      {ENVIRONMENTS.map((env) => {
        const Icon = env.icon
        const isActive = currentEnv === env.id
        const isUnlocked = unlockedThemes.includes(env.id)

        const handleClick = () => {
          setIsTimeSync(false) // Disable auto sync on manual override
          if (isUnlocked) {
            onSelectEnv(env.id)
          } else if (onOpenShop) {
            onOpenShop()
          }
        }

        return (
          <button
            key={env.id}
            onClick={handleClick}
            className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap ${
              isActive
                ? 'text-white shadow-md'
                : isUnlocked
                ? 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                : 'text-zinc-500 hover:text-amber-400 hover:bg-white/5 opacity-70'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activeEnvGlow"
                className="absolute inset-0 rounded-full border border-white/20"
                style={{ backgroundColor: `${env.accentColor}33` }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <Icon className="w-3.5 h-3.5 relative z-10" style={{ color: isActive ? env.accentColor : undefined }} />
            <span className="relative z-10 hidden sm:inline">{env.name}</span>
            {!isUnlocked && <Lock className="w-3 h-3 text-amber-400 relative z-10" />}
          </button>
        )
      })}
    </div>
  )
}
