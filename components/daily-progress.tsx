'use client'

import { Flame, Target } from 'lucide-react'

interface DailyProgressProps {
  todayFocus: number
  focusMinutes: number
  dailyGoal: number
  accent: string
}

function formatMinutes(mins: number): string {
  if (mins < 60) return `${mins}m`
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m === 0 ? `${h}h` : `${h}h ${m}m`
}

export function DailyProgress({ todayFocus, focusMinutes, dailyGoal, accent }: DailyProgressProps) {
  const pct = dailyGoal > 0 ? Math.min(100, (todayFocus / dailyGoal) * 100) : 0
  const reached = todayFocus >= dailyGoal && dailyGoal > 0

  return (
    <div className="glass w-full rounded-3xl p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Target className="size-4 text-muted-foreground" aria-hidden="true" />
          Today&apos;s Progress
        </div>
        <span
          className="inline-flex items-center gap-1 text-xs font-medium tabular-nums"
          style={{ color: reached ? accent : 'var(--muted-foreground)' }}
        >
          <Flame className="size-3.5" aria-hidden="true" />
          {todayFocus} / {dailyGoal}
        </span>
      </div>

      <div
        className="h-2 w-full overflow-hidden rounded-full"
        style={{ backgroundColor: 'var(--secondary)' }}
        role="progressbar"
        aria-valuenow={todayFocus}
        aria-valuemin={0}
        aria-valuemax={dailyGoal}
        aria-label="Daily focus goal progress"
      >
        <div
          className="h-full rounded-full transition-[width] duration-500"
          style={{ width: `${pct}%`, backgroundColor: accent }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>{formatMinutes(focusMinutes)} focused</span>
        <span>{reached ? 'Goal reached — nice work!' : `${Math.max(0, dailyGoal - todayFocus)} to go`}</span>
      </div>
    </div>
  )
}
