'use client'

import { Music2, Volume2, VolumeX } from 'lucide-react'
import { SOUND_OPTIONS, type SoundId } from '@/lib/ambient-audio'

interface AudioDockProps {
  activeSound: SoundId | null
  isPlaying: boolean
  volume: number
  muted: boolean
  accent: string
  onSelectSound: (id: SoundId) => void
  onVolumeChange: (v: number) => void
  onToggleMuted: () => void
}

function Equalizer({ active, accent }: { active: boolean; accent: string }) {
  const bars = [0, 1, 2, 3]
  return (
    <span className="flex h-4 items-end gap-0.5" aria-hidden="true">
      {bars.map((i) => (
        <span
          key={i}
          className="w-0.5 rounded-full"
          style={{
            height: '100%',
            backgroundColor: active ? accent : 'var(--muted-foreground)',
            transformOrigin: 'bottom',
            animation: active
              ? `eq-bounce ${0.7 + i * 0.18}s ease-in-out ${i * 0.12}s infinite`
              : 'none',
            transform: active ? undefined : 'scaleY(0.3)',
            opacity: active ? 1 : 0.5,
          }}
        />
      ))}
    </span>
  )
}

export function AudioDock({
  activeSound,
  isPlaying,
  volume,
  muted,
  accent,
  onSelectSound,
  onVolumeChange,
  onToggleMuted,
}: AudioDockProps) {
  return (
    <div className="glass w-full rounded-3xl p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Music2 className="size-4 text-muted-foreground" aria-hidden="true" />
          Ambient Sounds
        </div>
        <Equalizer active={isPlaying} accent={accent} />
      </div>

      {/* Sound pills */}
      <div className="flex flex-wrap gap-2">
        {SOUND_OPTIONS.map((opt) => {
          const selected = activeSound === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectSound(opt.id)}
              className="rounded-full border px-3.5 py-2 text-sm font-medium transition-all"
              style={{
                borderColor: selected ? accent : 'var(--border)',
                backgroundColor: selected ? `color-mix(in oklch, ${accent} 18%, transparent)` : 'transparent',
                color: selected ? accent : 'var(--muted-foreground)',
              }}
              aria-pressed={selected}
              title={opt.description}
            >
              {opt.name}
            </button>
          )
        })}
      </div>

      {/* Volume row */}
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleMuted}
          className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
          aria-label={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={muted ? 0 : volume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full outline-none [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-foreground [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-foreground"
          style={{
            background: `linear-gradient(to right, ${accent} ${(muted ? 0 : volume) * 100}%, var(--secondary) ${(muted ? 0 : volume) * 100}%)`,
          }}
          aria-label="Master volume"
        />
        <span className="w-9 shrink-0 text-right text-xs tabular-nums text-muted-foreground">
          {Math.round((muted ? 0 : volume) * 100)}
        </span>
      </div>
    </div>
  )
}
