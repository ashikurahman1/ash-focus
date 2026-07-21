'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Volume2,
  VolumeX,
  Play,
  Square,
  X,
  Sliders,
  CloudRain,
  Music,
  Flame,
  Keyboard,
  Coffee,
  Trees,
} from 'lucide-react'
import { soundMixer, DEFAULT_TRACKS, type TrackConfig, type TrackId } from '@/lib/sound-mixer'

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  CloudRain,
  Music,
  Flame,
  Keyboard,
  Coffee,
  Trees,
}

interface SoundMixerDrawerProps {
  isOpen: boolean
  onClose: () => void
  accent?: string
}

export function SoundMixerDrawer({ isOpen, onClose, accent = '#f59e0b' }: SoundMixerDrawerProps) {
  const [tracks, setTracks] = useState<TrackConfig[]>(DEFAULT_TRACKS)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [masterVol, setMasterVol] = useState(0.8)

  useEffect(() => {
    setIsPlaying(soundMixer.isPlaying())
    setIsMuted(soundMixer.getMuted())
  }, [isOpen])

  const toggleMasterPlay = () => {
    if (isPlaying) {
      soundMixer.stopAll()
      setIsPlaying(false)
    } else {
      soundMixer.startAll(tracks)
      setIsPlaying(true)
    }
  }

  const toggleMute = () => {
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    soundMixer.setMuted(nextMuted)
  }

  const handleMasterVolChange = (val: number) => {
    setMasterVol(val)
    soundMixer.setMasterVolume(val)
  }

  const toggleTrack = (id: TrackId) => {
    const updated = tracks.map((t) => {
      if (t.id === id) {
        const nextEnabled = !t.enabled
        soundMixer.setTrackVolume(id, t.volume, nextEnabled)
        return { ...t, enabled: nextEnabled }
      }
      return t
    })
    setTracks(updated)

    if (!isPlaying && updated.some((t) => t.enabled)) {
      soundMixer.startAll(updated)
      setIsPlaying(true)
    }
  }

  const handleTrackVolumeChange = (id: TrackId, volume: number) => {
    const updated = tracks.map((t) => {
      if (t.id === id) {
        soundMixer.setTrackVolume(id, volume, t.enabled)
        return { ...t, volume }
      }
      return t
    })
    setTracks(updated)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed z-50 bottom-24 right-4 sm:right-8 w-[92vw] sm:w-[380px] rounded-2xl glass-card border border-white/10 p-5 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5" style={{ color: accent }} />
                <h3 className="font-semibold text-sm text-zinc-100">Ambient Soundscapes Mixer</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Master Control Bar */}
            <div className="flex items-center justify-between bg-zinc-900/60 p-3 rounded-xl border border-white/5 mb-4">
              <button
                onClick={toggleMasterPlay}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-950 transition-all transform active:scale-95 shadow-md"
                style={{ backgroundColor: accent }}
              >
                {isPlaying ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current" /> Stop Audio
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" /> Play Soundscape
                  </>
                )}
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMute}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-300"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : masterVol}
                  onChange={(e) => handleMasterVolChange(parseFloat(e.target.value))}
                  className="w-20 accent-amber-500 cursor-pointer h-1.5 rounded-lg bg-zinc-700"
                />
              </div>
            </div>

            {/* Sound Layer Tracks List */}
            <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
              {tracks.map((t) => {
                const IconComponent = ICON_MAP[t.icon] || Music

                return (
                  <div
                    key={t.id}
                    className={`p-3 rounded-xl border transition-all duration-300 ${
                      t.enabled
                        ? 'bg-zinc-900/80 border-white/15 shadow-inner'
                        : 'bg-zinc-950/40 border-white/5 opacity-60'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => toggleTrack(t.id)}
                          className={`p-2 rounded-lg transition-colors ${
                            t.enabled ? 'bg-white/10 text-white' : 'bg-zinc-800 text-zinc-500'
                          }`}
                          style={t.enabled ? { color: accent } : undefined}
                        >
                          <IconComponent className="w-4 h-4" />
                        </button>
                        <div>
                          <p className="text-xs font-medium text-zinc-200">{t.name}</p>
                          <p className="text-[10px] text-zinc-400">{t.description}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleTrack(t.id)}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full border transition-colors ${
                          t.enabled
                            ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10'
                            : 'border-zinc-700 text-zinc-500'
                        }`}
                      >
                        {t.enabled ? 'ON' : 'OFF'}
                      </button>
                    </div>

                    {/* Volume Slider */}
                    {t.enabled && (
                      <div className="flex items-center gap-2 pt-1">
                        <Volume2 className="w-3 h-3 text-zinc-400" />
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.05"
                          value={t.volume}
                          onChange={(e) => handleTrackVolumeChange(t.id, parseFloat(e.target.value))}
                          className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                        />
                        <span className="text-[10px] font-mono text-zinc-400 w-7 text-right">
                          {Math.round(t.volume * 100)}%
                        </span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
