'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  DEFAULT_SETTINGS,
  durationFor,
  formatTime,
  SESSION_META,
  type PomodoroSettings,
  type SessionType,
} from '@/lib/pomodoro'
import { playTick } from '@/lib/ambient-audio'

const SETTINGS_KEY = 'lumen.settings.v1'
const STATS_KEY = 'lumen.stats.v1'
const TASK_KEY = 'lumen.task.v1'

function todayKey(): string {
  return new Date().toISOString().slice(0, 10)
}

interface Stats {
  completedFocus: number
  todayFocus: number
  focusMinutes: number
  date: string
}

function loadSettings(): PomodoroSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY)
    if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {
    /* noop */
  }
  return DEFAULT_SETTINGS
}

const EMPTY_STATS: Stats = {
  completedFocus: 0,
  todayFocus: 0,
  focusMinutes: 0,
  date: todayKey(),
}

function loadStats(): Stats {
  if (typeof window === 'undefined') return EMPTY_STATS
  try {
    const raw = window.localStorage.getItem(STATS_KEY)
    if (raw) {
      const parsed = { ...EMPTY_STATS, ...JSON.parse(raw) } as Stats
      // Reset the daily counter when the calendar day changes
      if (parsed.date !== todayKey()) {
        return { ...parsed, todayFocus: 0, date: todayKey() }
      }
      return parsed
    }
  } catch {
    /* noop */
  }
  return EMPTY_STATS
}

function loadTask(): string {
  if (typeof window === 'undefined') return ''
  try {
    return window.localStorage.getItem(TASK_KEY) ?? ''
  } catch {
    return ''
  }
}

export interface UsePomodoro {
  settings: PomodoroSettings
  updateSettings: (patch: Partial<PomodoroSettings>) => void
  sessionType: SessionType
  remaining: number
  total: number
  progress: number // 0..1 elapsed
  isRunning: boolean
  completedFocus: number
  todayFocus: number
  focusMinutes: number
  task: string
  setTask: (t: string) => void
  cycleIndex: number // 1-based focus session index within the current cycle
  toggle: () => void
  skip: () => void
  reset: () => void
  jumpTo: (type: SessionType) => void
  hydrated: boolean
}

export function usePomodoro(onComplete?: (next: SessionType) => void): UsePomodoro {
  const [settings, setSettings] = useState<PomodoroSettings>(DEFAULT_SETTINGS)
  const [stats, setStats] = useState<Stats>(EMPTY_STATS)
  const [sessionType, setSessionType] = useState<SessionType>('focus')
  const [remaining, setRemaining] = useState(DEFAULT_SETTINGS.focus * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [focusInCycle, setFocusInCycle] = useState(0)
  const [task, setTaskState] = useState('')
  const [hydrated, setHydrated] = useState(false)

  const endRef = useRef<number>(0)
  const rafRef = useRef<number | null>(null)
  const lastWholeSecondRef = useRef<number>(-1)
  const settingsRef = useRef(settings)
  settingsRef.current = settings
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  const total = durationFor(sessionType, settings)

  // Hydrate from localStorage once on mount
  useEffect(() => {
    const s = loadSettings()
    const st = loadStats()
    setSettings(s)
    setStats(st)
    setTaskState(loadTask())
    setRemaining(s.focus * 60)
    setHydrated(true)
  }, [])

  const setTask = useCallback((t: string) => {
    setTaskState(t)
    try {
      window.localStorage.setItem(TASK_KEY, t)
    } catch {
      /* noop */
    }
  }, [])

  // Persist settings
  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    } catch {
      /* noop */
    }
  }, [settings, hydrated])

  // Persist stats
  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STATS_KEY, JSON.stringify(stats))
    } catch {
      /* noop */
    }
  }, [stats, hydrated])

  const advance = useCallback(() => {
    setIsRunning(false)
    let next: SessionType
    let autoStart = false

    if (sessionType === 'focus') {
      const newCount = focusInCycle + 1
      setFocusInCycle(newCount)
      setStats((s) => {
        const sameDay = s.date === todayKey()
        return {
          completedFocus: s.completedFocus + 1,
          todayFocus: (sameDay ? s.todayFocus : 0) + 1,
          focusMinutes: (sameDay ? s.focusMinutes : 0) + settings.focus,
          date: todayKey(),
        }
      })
      if (newCount >= settings.longBreakInterval) {
        next = 'longBreak'
        setFocusInCycle(0)
      } else {
        next = 'shortBreak'
      }
      autoStart = settings.autoStartBreaks
    } else {
      next = 'focus'
      autoStart = settings.autoStartPomodoros
    }

    setSessionType(next)
    setRemaining(durationFor(next, settings))
    onCompleteRef.current?.(next)
    if (autoStart) {
      endRef.current = Date.now() + durationFor(next, settings) * 1000
      setIsRunning(true)
    }
  }, [sessionType, focusInCycle, settings])

  // Ticking loop
  useEffect(() => {
    if (!isRunning) return
    let frame: number
    const tick = () => {
      const secsLeft = Math.max(0, (endRef.current - Date.now()) / 1000)
      setRemaining(secsLeft)
      // optional ticking clock, once per whole second
      const whole = Math.ceil(secsLeft)
      if (settingsRef.current.tickingSound && whole !== lastWholeSecondRef.current && whole > 0) {
        lastWholeSecondRef.current = whole
        playTick()
      }
      if (secsLeft <= 0.05) {
        advance()
        return
      }
      frame = window.requestAnimationFrame(tick)
      rafRef.current = frame
    }
    frame = window.requestAnimationFrame(tick)
    rafRef.current = frame
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [isRunning, advance])

  // Tab title sync
  useEffect(() => {
    if (typeof document === 'undefined') return
    const tag = SESSION_META[sessionType].short
    if (isRunning) {
      document.title = `(${formatTime(remaining)}) ${tag} — Lumen`
    } else {
      document.title = `${tag} — Lumen Pomodoro Timer`
    }
  }, [remaining, isRunning, sessionType])

  const toggle = useCallback(() => {
    setIsRunning((running) => {
      if (running) {
        return false
      }
      endRef.current = Date.now() + remaining * 1000
      return true
    })
  }, [remaining])

  const skip = useCallback(() => {
    advance()
  }, [advance])

  const reset = useCallback(() => {
    setIsRunning(false)
    setRemaining(durationFor(sessionType, settings))
  }, [sessionType, settings])

  const jumpTo = useCallback(
    (type: SessionType) => {
      setIsRunning(false)
      setSessionType(type)
      setRemaining(durationFor(type, settings))
    },
    [settings],
  )

  const updateSettings = useCallback(
    (patch: Partial<PomodoroSettings>) => {
      setSettings((prev) => {
        const nextSettings = { ...prev, ...patch }
        // If the current (idle) session's duration changed, refresh remaining
        setRemaining((r) => {
          if (isRunning) return r
          return durationFor(sessionType, nextSettings)
        })
        return nextSettings
      })
    },
    [isRunning, sessionType],
  )

  const progress = total > 0 ? 1 - remaining / total : 0

  return {
    settings,
    updateSettings,
    sessionType,
    remaining,
    total,
    progress,
    isRunning,
    completedFocus: stats.completedFocus,
    todayFocus: stats.todayFocus,
    focusMinutes: stats.focusMinutes,
    task,
    setTask,
    cycleIndex: sessionType === 'focus' ? focusInCycle + 1 : focusInCycle,
    toggle,
    skip,
    reset,
    jumpTo,
    hydrated,
  }
}
