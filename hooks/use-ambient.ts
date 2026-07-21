'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AmbientEngine, type SoundId } from '@/lib/ambient-audio'

const AUDIO_KEY = 'lumen.audio.v1'

interface PersistedAudio {
  sound: SoundId | null
  volume: number
  muted: boolean
}

export function useAmbient() {
  const engineRef = useRef<AmbientEngine | null>(null)
  const [activeSound, setActiveSound] = useState<SoundId | null>(null)
  const [volume, setVolumeState] = useState(0.6)
  const [muted, setMutedState] = useState(false)

  // lazy init engine + restore prefs (sound is not auto-played; browsers require a gesture)
  useEffect(() => {
    engineRef.current = new AmbientEngine()
    try {
      const raw = window.localStorage.getItem(AUDIO_KEY)
      if (raw) {
        const p = JSON.parse(raw) as PersistedAudio
        if (typeof p.volume === 'number') setVolumeState(p.volume)
        if (typeof p.muted === 'boolean') setMutedState(p.muted)
      }
    } catch {
      /* noop */
    }
    return () => {
      engineRef.current?.dispose()
      engineRef.current = null
    }
  }, [])

  const persist = useCallback((sound: SoundId | null, vol: number, isMuted: boolean) => {
    try {
      window.localStorage.setItem(AUDIO_KEY, JSON.stringify({ sound, volume: vol, muted: isMuted }))
    } catch {
      /* noop */
    }
  }, [])

  const selectSound = useCallback(
    (sound: SoundId) => {
      const engine = engineRef.current
      if (!engine) return
      if (activeSound === sound) {
        engine.fadeOutAndStop()
        setActiveSound(null)
        persist(null, volume, muted)
        return
      }
      engine.setVolume(volume)
      engine.setMuted(muted)
      engine.play(sound)
      setActiveSound(sound)
      persist(sound, volume, muted)
    },
    [activeSound, volume, muted, persist],
  )

  const stop = useCallback(() => {
    engineRef.current?.fadeOutAndStop()
    setActiveSound(null)
    persist(null, volume, muted)
  }, [volume, muted, persist])

  const setVolume = useCallback(
    (v: number) => {
      setVolumeState(v)
      engineRef.current?.setVolume(v)
      persist(activeSound, v, muted)
    },
    [activeSound, muted, persist],
  )

  const toggleMuted = useCallback(() => {
    setMutedState((m) => {
      const next = !m
      engineRef.current?.setMuted(next)
      persist(activeSound, volume, next)
      return next
    })
  }, [activeSound, volume, persist])

  return {
    activeSound,
    volume,
    muted,
    isPlaying: activeSound !== null && !muted,
    selectSound,
    stop,
    setVolume,
    toggleMuted,
  }
}
