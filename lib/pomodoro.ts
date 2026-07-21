export type SessionType = 'focus' | 'shortBreak' | 'longBreak'

export interface PomodoroSettings {
  focus: number // minutes
  shortBreak: number // minutes
  longBreak: number // minutes
  longBreakInterval: number // focus sessions before a long break
  autoStartBreaks: boolean
  autoStartPomodoros: boolean
  audioAutoplay: boolean
  notifications: boolean
  tickingSound: boolean
  dailyGoal: number // target focus sessions per day
}

export const DEFAULT_SETTINGS: PomodoroSettings = {
  focus: 25,
  shortBreak: 5,
  longBreak: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  audioAutoplay: true,
  notifications: false,
  tickingSound: false,
  dailyGoal: 8,
}

export const SESSION_META: Record<
  SessionType,
  { label: string; short: string; token: string; icon: string }
> = {
  focus: { label: 'Focus Session', short: 'Focus', token: 'var(--focus)', icon: 'target' },
  shortBreak: { label: 'Short Break', short: 'Short Break', token: 'var(--short-break)', icon: 'coffee' },
  longBreak: { label: 'Long Break', short: 'Long Break', token: 'var(--long-break)', icon: 'palmtree' },
}

export function durationFor(type: SessionType, settings: PomodoroSettings): number {
  switch (type) {
    case 'focus':
      return settings.focus * 60
    case 'shortBreak':
      return settings.shortBreak * 60
    case 'longBreak':
      return settings.longBreak * 60
  }
}

export function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds))
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}
