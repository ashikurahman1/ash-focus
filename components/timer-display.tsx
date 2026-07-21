'use client'

import { motion } from 'framer-motion'
import { Coffee, Target, TreePalm, ShieldAlert, Flame, Zap } from 'lucide-react'
import { formatTime, SESSION_META, type SessionType } from '@/lib/pomodoro'
import { FocusTree } from '@/components/focus-tree'
import type { PetType } from '@/lib/gamification'

const ICONS = {
  focus: Target,
  shortBreak: Coffee,
  longBreak: TreePalm,
} as const

interface TimerDisplayProps {
  sessionType: SessionType
  remaining: number
  progress: number // 0..1 elapsed
  isRunning: boolean
  cycleIndex: number
  longBreakInterval: number
  task: string
  accent: string
  petEnergy?: number
  petType?: PetType
  onSelectPetType?: (type: PetType) => void
  isHardcore?: boolean
  comboStreak?: number
}

export function TimerDisplay({
  sessionType,
  remaining,
  progress,
  isRunning,
  cycleIndex,
  longBreakInterval,
  task,
  accent,
  petEnergy = 85,
  petType = 'shiba',
  onSelectPetType,
  isHardcore = false,
  comboStreak = 1,
}: TimerDisplayProps) {
  const box = 440
  const stroke = 10
  const pad = 16
  const radius = (box - stroke) / 2 - pad // = 199
  const center = box / 2 // = 220
  const circumference = 2 * Math.PI * radius

  // Calculate stroke dashoffset for ring progress
  const remainingFraction = Math.max(0, Math.min(1, 1 - progress))
  const dashoffset = circumference * (1 - remainingFraction)

  const Icon = ICONS[sessionType]
  const meta = SESSION_META[sessionType]
  const progressPercent = Math.round(progress * 100)

  return (
    <div className="relative flex flex-col items-center justify-center w-full my-1">
      {/* Strict & Combo Multiplier Badges */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
        {isHardcore && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-3 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-[11px] font-bold text-red-400 flex items-center gap-1.5 shadow-lg backdrop-blur-md animate-pulse"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Strict Tab-Lock Active</span>
          </motion.div>
        )}

        {comboStreak >= 3 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={`px-3 py-1 rounded-full border text-[11px] font-extrabold flex items-center gap-1.5 shadow-lg backdrop-blur-md ${
              comboStreak >= 5
                ? 'bg-amber-500/25 border-amber-400 text-amber-300 animate-bounce'
                : 'bg-purple-500/25 border-purple-400 text-purple-300'
            }`}
          >
            {comboStreak >= 5 ? <Zap className="w-3.5 h-3.5 text-amber-400" /> : <Flame className="w-3.5 h-3.5 text-purple-400" />}
            <span>{comboStreak >= 5 ? '⚡ GOD MODE (3x Multiplier)' : '🔥 IN THE ZONE (2x Multiplier)'}</span>
          </motion.div>
        )}
      </div>

      {/* Outer Circle Ring */}
      <div className="relative aspect-square w-full max-w-[400px] sm:max-w-[440px] flex items-center justify-center">
        <svg
          viewBox={`0 0 ${box} ${box}`}
          className="h-full w-full -rotate-90 overflow-visible"
          role="img"
          aria-label={`${meta.label}, ${formatTime(remaining)} remaining`}
        >
          {/* Background Ring Track (Complete 360 Circle) */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={isHardcore ? 'rgba(239, 68, 68, 0.25)' : 'rgba(255, 255, 255, 0.14)'}
            strokeWidth={stroke}
          />
          {/* Active Animated Progress Stroke */}
          <motion.circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={isHardcore ? '#ef4444' : comboStreak >= 5 ? '#f59e0b' : accent}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={false}
            animate={{ strokeDashoffset: dashoffset }}
            transition={{ duration: 0.4, ease: 'linear' }}
            style={{
              filter: `drop-shadow(0 0 16px ${isHardcore ? '#ef4444' : comboStreak >= 5 ? '#f59e0b' : accent})`,
            }}
          />
        </svg>

        {/* Center Content with Focus Tree & Timer */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-8 sm:px-12 text-center py-6">
          {/* Compact Focus Pet Gamification Widget */}
          <FocusTree
            progress={progressPercent}
            isRunning={isRunning}
            sessionType={sessionType}
            accent={accent}
            petEnergy={petEnergy}
            petType={petType}
            onSelectPetType={onSelectPetType}
          />

          {/* Session Tag */}
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[11px] font-medium tracking-wide shadow-sm backdrop-blur-md mt-0.5"
            style={{
              color: isHardcore ? '#fca5a5' : accent,
              borderColor: isHardcore ? 'rgba(239,68,68,0.5)' : `color-mix(in oklch, ${accent} 40%, transparent)`,
              backgroundColor: isHardcore ? 'rgba(239,68,68,0.15)' : `color-mix(in oklch, ${accent} 12%, transparent)`,
            }}
          >
            <Icon className="w-3 h-3" />
            {meta.label}
            {sessionType === 'focus' && ` #${cycleIndex}`}
          </span>

          {/* Big Timer Digits */}
          <span className="font-mono text-5xl sm:text-6xl font-bold tabular-nums tracking-tight text-white drop-shadow-md my-0.5">
            {formatTime(remaining)}
          </span>

          {/* Task or Status */}
          {task ? (
            <span className="line-clamp-1 max-w-[14rem] text-xs font-medium text-zinc-300">
              🎯 {task}
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-[11px] text-zinc-400">
              <span
                className="inline-block w-1.5 h-1.5 rounded-full transition-colors"
                style={{ backgroundColor: isRunning ? (isHardcore ? '#ef4444' : accent) : '#71717a' }}
              />
              {isRunning ? (isHardcore ? 'Strict mode focusing' : 'Focus in progress') : 'Ready to start'}
            </span>
          )}

          {/* Cycle Progress Dots */}
          <span className="flex items-center gap-1.5 mt-0.5" aria-hidden="true">
            {Array.from({ length: longBreakInterval }).map((_, i) => {
              const done = sessionType === 'focus' ? i < cycleIndex - 1 : i < cycleIndex
              const current = sessionType === 'focus' && i === cycleIndex - 1
              return (
                <span
                  key={i}
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: done || current ? (isHardcore ? '#ef4444' : accent) : 'rgba(255, 255, 255, 0.18)',
                    boxShadow: current ? `0 0 8px ${isHardcore ? '#ef4444' : accent}` : undefined,
                    scale: current ? 1.2 : 1,
                  }}
                />
              )
            })}
          </span>
        </div>
      </div>
    </div>
  )
}
