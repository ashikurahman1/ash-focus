'use client'

import { motion } from 'motion/react'
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react'

interface ControlsProps {
  isRunning: boolean
  accent: string
  onToggle: () => void
  onSkip: () => void
  onReset: () => void
}

export function Controls({ isRunning, accent, onToggle, onSkip, onReset }: ControlsProps) {
  return (
    <div className="flex items-center justify-center gap-4">
      <motion.button
        type="button"
        onClick={onReset}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.92 }}
        className="flex size-12 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Reset timer"
      >
        <RotateCcw className="size-5" aria-hidden="true" />
      </motion.button>

      <motion.button
        type="button"
        onClick={onToggle}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        className="flex size-20 items-center justify-center rounded-full text-background shadow-lg"
        style={{ backgroundColor: accent, boxShadow: `0 8px 30px -6px ${accent}` }}
        aria-label={isRunning ? 'Pause timer' : 'Start timer'}
      >
        {isRunning ? (
          <Pause className="size-8 fill-current" aria-hidden="true" />
        ) : (
          <Play className="size-8 translate-x-0.5 fill-current" aria-hidden="true" />
        )}
      </motion.button>

      <motion.button
        type="button"
        onClick={onSkip}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.92 }}
        className="flex size-12 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Skip to next session"
      >
        <SkipForward className="size-5" aria-hidden="true" />
      </motion.button>
    </div>
  )
}
