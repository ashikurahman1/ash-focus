'use client'

import { motion } from 'motion/react'
import { SESSION_META, type SessionType } from '@/lib/pomodoro'

const ORDER: SessionType[] = ['focus', 'shortBreak', 'longBreak']

interface SessionTabsProps {
  active: SessionType
  accent: string
  onSelect: (type: SessionType) => void
}

export function SessionTabs({ active, accent, onSelect }: SessionTabsProps) {
  return (
    <div className="glass inline-flex items-center gap-1 rounded-full p-1">
      {ORDER.map((type) => {
        const isActive = active === type
        return (
          <button
            key={type}
            type="button"
            onClick={() => onSelect(type)}
            className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors"
            style={{ color: isActive ? 'var(--background)' : 'var(--muted-foreground)' }}
          >
            {isActive && (
              <motion.span
                layoutId="session-pill"
                className="absolute inset-0 rounded-full"
                style={{ backgroundColor: accent }}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10 whitespace-nowrap">{SESSION_META[type].short}</span>
          </button>
        )
      })}
    </div>
  )
}
