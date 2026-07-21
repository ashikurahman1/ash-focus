'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Music, Video, X, Link as LinkIcon, Sparkles, VolumeX, Play } from 'lucide-react'

interface MediaPlayerWidgetProps {
  isOpen: boolean
  onClose: () => void
  accent?: string
}

type Provider = 'spotify' | 'youtube'

interface Preset {
  id: string
  name: string
  provider: Provider
  embedUrl: string
}

const PRESETS: Preset[] = [
  {
    id: 'spotify-lofi',
    name: 'Spotify: Lofi Beats (Official)',
    provider: 'spotify',
    embedUrl: 'https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M?utm_source=generator',
  },
  {
    id: 'spotify-chill',
    name: 'Spotify: Chill Lofi Study',
    provider: 'spotify',
    embedUrl: 'https://open.spotify.com/embed/playlist/37i9dQZF1DX8Ueb9gB4YyT?utm_source=generator',
  },
  {
    id: 'youtube-lofigirl',
    name: 'YouTube: Lofi Girl 24/7 Live',
    provider: 'youtube',
    embedUrl: 'https://www.youtube.com/embed/5qap5aO4i9A',
  },
  {
    id: 'youtube-piano',
    name: 'YouTube: Peaceful Piano Radio',
    provider: 'youtube',
    embedUrl: 'https://www.youtube.com/embed/DWcJFNfaw9c',
  },
  {
    id: 'youtube-synthwave',
    name: 'YouTube: Synthwave Chill',
    provider: 'youtube',
    embedUrl: 'https://www.youtube.com/embed/4xDzrJKXOOY',
  },
]

function parseMediaUrl(input: string, enableAutoplay = true): { url: string; provider: Provider } {
  const str = input.trim()

  if (str.includes('spotify.com')) {
    if (!str.includes('/embed/')) {
      return { url: str.replace('open.spotify.com/', 'open.spotify.com/embed/'), provider: 'spotify' }
    }
    return { url: str, provider: 'spotify' }
  }

  let videoId = ''
  if (str.includes('v=')) {
    videoId = str.split('v=')[1]?.split('&')[0] || ''
  } else if (str.includes('youtu.be/')) {
    videoId = str.split('youtu.be/')[1]?.split('?')[0] || ''
  } else if (str.includes('youtube.com/live/')) {
    videoId = str.split('youtube.com/live/')[1]?.split('?')[0] || ''
  } else if (str.includes('youtube.com/embed/')) {
    videoId = str.split('youtube.com/embed/')[1]?.split('?')[0] || ''
  }

  if (videoId) {
    const autoplayParam = enableAutoplay ? '?autoplay=1' : ''
    return { url: `https://www.youtube.com/embed/${videoId}${autoplayParam}`, provider: 'youtube' }
  }

  return { url: str, provider: str.includes('spotify') ? 'spotify' : 'youtube' }
}

export function MediaPlayerWidget({ isOpen, onClose, accent = '#f59e0b' }: MediaPlayerWidgetProps) {
  const [provider, setProvider] = useState<Provider>('youtube')
  const [currentEmbedUrl, setCurrentEmbedUrl] = useState<string>('')
  const [customInput, setCustomInput] = useState('')
  const [isPlaying, setIsPlaying] = useState(false) // DEFAULT IS PAUSED - NO UNWANTED AUTOPLAY!

  // Load custom saved media URL (without autoplay)
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ashfocus.co_custom_media')
      if (saved) {
        const parsed = parseMediaUrl(saved, false)
        setCurrentEmbedUrl(parsed.url)
        setProvider(parsed.provider)
      }
    } catch {
      /* noop */
    }
  }, [])

  // Switch Provider Tab
  const handleSelectProvider = (p: Provider) => {
    setProvider(p)
    const firstPreset = PRESETS.find((item) => item.provider === p)
    if (firstPreset) {
      setCurrentEmbedUrl(firstPreset.embedUrl)
    }
  }

  // Process custom Spotify or YouTube links
  const handleApplyCustomUrl = (e: React.FormEvent) => {
    e.preventDefault()
    if (!customInput.trim()) return

    const parsed = parseMediaUrl(customInput, true)
    setCurrentEmbedUrl(parsed.url)
    setProvider(parsed.provider)
    setIsPlaying(true)

    try {
      localStorage.setItem('ashfocus.co_custom_media', parsed.url)
    } catch {
      /* noop */
    }
    setCustomInput('')
  }

  const handleStopAudio = () => {
    setIsPlaying(false)
    setCurrentEmbedUrl('')
  }

  const handlePlayPreset = (preset: Preset) => {
    const autoplayUrl = preset.provider === 'youtube' && !preset.embedUrl.includes('autoplay=1')
      ? `${preset.embedUrl}?autoplay=1`
      : preset.embedUrl
    setCurrentEmbedUrl(autoplayUrl)
    setIsPlaying(true)
  }

  return (
    <>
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

            {/* Player Modal Drawer */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="fixed z-50 bottom-24 right-4 sm:right-32 w-[92vw] sm:w-[420px] rounded-2xl glass-card border border-white/10 p-5 shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Music className="w-5 h-5" style={{ color: accent }} />
                  <h3 className="font-semibold text-sm text-zinc-100">YouTube & Spotify Player</h3>
                </div>
                <div className="flex items-center gap-1">
                  {isPlaying && (
                    <button
                      onClick={handleStopAudio}
                      title="Stop Audio Playback"
                      className="p-1 px-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 font-bold text-[10px] flex items-center gap-1 border border-red-500/30 transition-colors"
                    >
                      <VolumeX className="w-3.5 h-3.5" /> Stop
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Provider Tabs */}
              <div className="flex items-center gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => handleSelectProvider('youtube')}
                  className={`flex items-center gap-2 flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold transition-all border ${provider === 'youtube'
                      ? 'bg-red-500/15 border-red-500/40 text-red-400 shadow-md'
                      : 'bg-zinc-900/60 border-white/5 text-zinc-400 hover:text-white'
                    }`}
                >
                  <Video className="w-3.5 h-3.5" /> YouTube Live
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectProvider('spotify')}
                  className={`flex items-center gap-2 flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold transition-all border ${provider === 'spotify'
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400 shadow-md'
                      : 'bg-zinc-900/60 border-white/5 text-zinc-400 hover:text-white'
                    }`}
                >
                  <Music className="w-3.5 h-3.5" /> Spotify Embed
                </button>
              </div>

              {/* Curated Presets */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3 scrollbar-none">
                {PRESETS.filter((p) => p.provider === provider).map((preset) => (
                  <button
                    type="button"
                    key={preset.id}
                    onClick={() => handlePlayPreset(preset)}
                    className={`flex-shrink-0 text-[10px] px-2.5 py-1 rounded-full border transition-all ${currentEmbedUrl.includes(preset.id) && isPlaying
                        ? 'border-amber-400/60 text-amber-300 bg-amber-400/10 font-semibold shadow-sm'
                        : 'border-white/10 text-zinc-400 bg-zinc-900/50 hover:text-zinc-200'
                      }`}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>

              {/* Active Embed View inside Modal */}
              {isPlaying && currentEmbedUrl ? (
                <div className="relative w-full rounded-xl overflow-hidden bg-black border border-white/10 shadow-inner mb-3">
                  {provider === 'spotify' ? (
                    <iframe
                      src={currentEmbedUrl}
                      width="100%"
                      height="152"
                      frameBorder="0"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      className="rounded-xl"
                    />
                  ) : (
                    <iframe
                      src={currentEmbedUrl}
                      width="100%"
                      height="210"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      className="rounded-xl"
                    />
                  )}
                </div>
              ) : (
                <div className="p-6 rounded-xl bg-zinc-900/80 border border-white/10 text-center mb-3 space-y-2">
                  <p className="text-xs text-zinc-400">Media player is currently stopped.</p>
                  <button
                    type="button"
                    onClick={() => {
                      const fallback = PRESETS.find((p) => p.provider === provider)
                      if (fallback) handlePlayPreset(fallback)
                    }}
                    className="py-1.5 px-4 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs flex items-center justify-center gap-1.5 mx-auto active:scale-95 transition-transform"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> Play Lofi / Ambient Audio
                  </button>
                </div>
              )}

              {/* Custom Link Input Form */}
              <form onSubmit={handleApplyCustomUrl} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <LinkIcon className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    placeholder={`Paste YouTube or Spotify link...`}
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-zinc-900/80 border border-white/10 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500/60"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-xl text-zinc-950 font-semibold text-xs transition-transform active:scale-95 shadow-md flex-shrink-0"
                  style={{ backgroundColor: accent }}
                >
                  Connect
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* BACKGROUND AUDIO PLAYER (Active ONLY when modal is CLOSED and user explicitly STARTED playback) */}
      {!isOpen && isPlaying && currentEmbedUrl && (
        <div className="fixed -bottom-96 -right-96 w-1 h-1 overflow-hidden pointer-events-none opacity-0 z-0">
          <iframe
            src={currentEmbedUrl}
            width="100"
            height="100"
            frameBorder="0"
            allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        </div>
      )}
    </>
  )
}
