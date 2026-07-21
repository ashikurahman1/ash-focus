'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Minus, Plus, RotateCcw, X } from 'lucide-react'
import { DEFAULT_SETTINGS, type PomodoroSettings } from '@/lib/pomodoro'

interface SettingsModalProps {
  open: boolean
  settings: PomodoroSettings
  accent: string
  onClose: () => void
  onChange: (patch: Partial<PomodoroSettings>) => void
  onResetTimer: () => void
}

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  onChange: (v: number) => void
}) {
  const clamp = (v: number) => Math.min(max, Math.max(min, v))
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-foreground">{label}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(clamp(value - 1))}
          className="flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:text-foreground"
          aria-label={`Decrease ${label}`}
        >
          <Minus className="size-4" />
        </button>
        <input
          type="number"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(clamp(Number(e.target.value) || min))}
          className="w-14 rounded-lg border border-border bg-secondary/50 py-1.5 text-center text-sm font-medium tabular-nums text-foreground outline-none focus:border-ring"
          aria-label={label}
        />
        <button
          type="button"
          onClick={() => onChange(clamp(value + 1))}
          className="flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:text-foreground"
          aria-label={`Increase ${label}`}
        >
          <Plus className="size-4" />
        </button>
      </div>
    </div>
  )
}

function Toggle({
  label,
  checked,
  accent,
  onChange,
}: {
  label: string
  checked: boolean
  accent: string
  onChange: (v: boolean) => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4"
    >
      <span className="text-sm text-foreground">{label}</span>
      <span
        className="relative h-6 w-11 rounded-full transition-colors"
        style={{ backgroundColor: checked ? accent : 'var(--secondary)' }}
      >
        <motion.span
          className="absolute top-0.5 size-5 rounded-full bg-background shadow"
          animate={{ left: checked ? 22 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 34 }}
        />
      </span>
    </button>
  )
}

export function SettingsModal({
  open,
  settings,
  accent,
  onClose,
  onChange,
  onResetTimer,
}: SettingsModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Timer settings"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="glass relative z-10 w-full max-w-md rounded-3xl p-6"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Settings</h2>
              <button
                type="button"
                onClick={onClose}
                className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Close settings"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-5">
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Durations (minutes)
                </p>
                <Stepper
                  label="Focus"
                  value={settings.focus}
                  min={1}
                  max={120}
                  onChange={(v) => onChange({ focus: v })}
                />
                <Stepper
                  label="Short Break"
                  value={settings.shortBreak}
                  min={1}
                  max={60}
                  onChange={(v) => onChange({ shortBreak: v })}
                />
                <Stepper
                  label="Long Break"
                  value={settings.longBreak}
                  min={1}
                  max={90}
                  onChange={(v) => onChange({ longBreak: v })}
                />
                <Stepper
                  label="Long Break Interval"
                  value={settings.longBreakInterval}
                  min={2}
                  max={8}
                  onChange={(v) => onChange({ longBreakInterval: v })}
                />
                <Stepper
                  label="Daily Goal (sessions)"
                  value={settings.dailyGoal}
                  min={1}
                  max={20}
                  onChange={(v) => onChange({ dailyGoal: v })}
                />
              </div>

              <div className="h-px bg-border" />

              <div className="space-y-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Automation
                </p>
                <Toggle
                  label="Auto-start breaks"
                  checked={settings.autoStartBreaks}
                  accent={accent}
                  onChange={(v) => onChange({ autoStartBreaks: v })}
                />
                <Toggle
                  label="Auto-start pomodoros"
                  checked={settings.autoStartPomodoros}
                  accent={accent}
                  onChange={(v) => onChange({ autoStartPomodoros: v })}
                />
                <Toggle
                  label="Audio autoplay with timer"
                  checked={settings.audioAutoplay}
                  accent={accent}
                  onChange={(v) => onChange({ audioAutoplay: v })}
                />
                <Toggle
                  label="Ticking clock while running"
                  checked={settings.tickingSound}
                  accent={accent}
                  onChange={(v) => onChange({ tickingSound: v })}
                />
                <Toggle
                  label="Desktop notifications"
                  checked={settings.notifications}
                  accent={accent}
                  onChange={(v) => {
                    if (v && typeof Notification !== 'undefined' && Notification.permission === 'default') {
                      Notification.requestPermission().then((perm) => {
                        onChange({ notifications: perm === 'granted' })
                      })
                    } else {
                      onChange({ notifications: v })
                    }
                  }}
                />
              </div>

              <div className="h-px bg-border" />

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onChange(DEFAULT_SETTINGS)}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Restore defaults
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetTimer()
                    onClose()
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary/60"
                >
                  <RotateCcw className="size-4" />
                  Reset timer
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
