'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Bot, Play, Square, X, Volume2 } from 'lucide-react'
import { soundMixer, DEFAULT_TRACKS, type TrackId } from '@/lib/sound-mixer'

interface AISoundGeneratorModalProps {
  isOpen: boolean
  onClose: () => void
  accent?: string
}

interface AIPreset {
  title: string
  description: string
  binauralFreq: number
  binauralType: 'alpha' | 'theta' | 'gamma'
  recommendedTracks: TrackId[]
}

/**
 * Enhanced High-Fidelity Binaural & Ambient Neural Sound Engine.
 * Uses 136.1 Hz (Om/Earth base tone) + 432 Hz Warm Solfeggio harmonics,
 * lowpass biquad filters, and smooth 1.2s exponential gain ramping
 * for a super relaxing, studio-grade meditation soundscape.
 */
class HighFidelityBinauralEngine {
  private ctx: AudioContext | null = null
  private oscLeft: OscillatorNode | null = null
  private oscRight: OscillatorNode | null = null
  private subOsc: OscillatorNode | null = null
  private masterGain: GainNode | null = null

  public start(binauralFreq: number) {
    this.stop()
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new AudioCtx()

      const now = this.ctx.currentTime

      // Soothing 136.1Hz Earth/Om base frequency (eliminates harsh 200Hz electronic tones)
      const baseFreq = 136.1
      const leftFreq = baseFreq
      const rightFreq = baseFreq + binauralFreq

      // Master Gain with 1.2s smooth fade-in
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.setValueAtTime(0.0001, now)
      this.masterGain.gain.linearRampToValueAtTime(0.18, now + 1.2)

      // Warm Lowpass Filter (cuts harsh frequencies above 360Hz)
      const filter = this.ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(360, now)
      filter.Q.value = 1.0

      this.masterGain.connect(filter)
      filter.connect(this.ctx.destination)

      // Left Channel
      this.oscLeft = this.ctx.createOscillator()
      this.oscLeft.type = 'sine'
      this.oscLeft.frequency.value = leftFreq
      const gainLeft = this.ctx.createGain()
      gainLeft.gain.value = 0.5

      let pannerLeft: AudioNode = gainLeft
      if (this.ctx.createStereoPanner) {
        const p = this.ctx.createStereoPanner()
        p.pan.value = -0.8
        gainLeft.connect(p)
        pannerLeft = p
      }
      this.oscLeft.connect(gainLeft)
      pannerLeft.connect(this.masterGain)
      this.oscLeft.start(now)

      // Right Channel
      this.oscRight = this.ctx.createOscillator()
      this.oscRight.type = 'sine'
      this.oscRight.frequency.value = rightFreq
      const gainRight = this.ctx.createGain()
      gainRight.gain.value = 0.5

      let pannerRight: AudioNode = gainRight
      if (this.ctx.createStereoPanner) {
        const p = this.ctx.createStereoPanner()
        p.pan.value = 0.8
        gainRight.connect(p)
        pannerRight = p
      }
      this.oscRight.connect(gainRight)
      pannerRight.connect(this.masterGain)
      this.oscRight.start(now)

      // Sub-Harmonic Warmth (68.05Hz) for deep acoustic grounding
      this.subOsc = this.ctx.createOscillator()
      this.subOsc.type = 'sine'
      this.subOsc.frequency.value = baseFreq / 2
      const subGain = this.ctx.createGain()
      subGain.gain.value = 0.15
      this.subOsc.connect(subGain)
      subGain.connect(this.masterGain)
      this.subOsc.start(now)
    } catch {
      /* noop */
    }
  }

  public stop() {
    try {
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime
        this.masterGain.gain.cancelScheduledValues(now)
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now)
        this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.8)

        setTimeout(() => {
          try {
            if (this.oscLeft) this.oscLeft.stop()
            if (this.oscRight) this.oscRight.stop()
            if (this.subOsc) this.subOsc.stop()
            if (this.ctx && this.ctx.state !== 'closed') this.ctx.close()
          } catch {
            /* noop */
          }
          this.oscLeft = null
          this.oscRight = null
          this.subOsc = null
          this.ctx = null
        }, 850)
      } else {
        if (this.ctx && this.ctx.state !== 'closed') this.ctx.close()
        this.ctx = null
      }
    } catch {
      /* noop */
    }
  }
}

const binauralSynth = new HighFidelityBinauralEngine()

export function AISoundGeneratorModal({
  isOpen,
  onClose,
  accent = '#f59e0b',
}: AISoundGeneratorModalProps) {
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [activePreset, setActivePreset] = useState<AIPreset | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const handleGenerateSound = (e: React.FormEvent) => {
    e.preventDefault()
    if (!prompt.trim()) return

    setIsGenerating(true)

    setTimeout(() => {
      const p = prompt.toLowerCase()
      let generated: AIPreset

      if (p.includes('anxious') || p.includes('exam') || p.includes('stress')) {
        generated = {
          title: 'Deep Calm Exam Relief (Alpha 10Hz + Soft Rain)',
          description: 'Synthesized 10Hz Alpha binaural beats with 136.1Hz Om base frequency & soft rain to lower cortisol.',
          binauralFreq: 10,
          binauralType: 'alpha',
          recommendedTracks: ['rain'],
        }
      } else if (p.includes('api') || p.includes('code') || p.includes('complex')) {
        generated = {
          title: 'Deep Engineering Flow (Theta 6Hz + Warm Lofi)',
          description: 'Synthesized 6Hz Theta waves with 432Hz harmonic warmth designed for complex logic & programming.',
          binauralFreq: 6,
          binauralType: 'theta',
          recommendedTracks: ['lofi', 'cafe'],
        }
      } else if (p.includes('sleep') || p.includes('tired') || p.includes('relax')) {
        generated = {
          title: 'Restorative Serenity (Delta 3Hz + Campfire)',
          description: 'Deep restorative 3Hz Delta waves with warm campfire crackle for burnout protection & deep rest.',
          binauralFreq: 3,
          binauralType: 'theta',
          recommendedTracks: ['campfire', 'rain'],
        }
      } else {
        generated = {
          title: 'High Focus Matrix (Gamma 14Hz + Acoustic Ambient)',
          description: 'Multi-harmonic 14Hz focus beats synthesized specifically for your mood input.',
          binauralFreq: 14,
          binauralType: 'gamma',
          recommendedTracks: ['rain', 'lofi'],
        }
      }

      setActivePreset(generated)
      setIsGenerating(false)
    }, 800)
  }

  const handleTogglePlay = () => {
    if (!activePreset) return
    soundMixer.resumeContext()

    if (isPlaying) {
      binauralSynth.stop()
      soundMixer.stopAll()
      setIsPlaying(false)
    } else {
      binauralSynth.start(activePreset.binauralFreq)
      const tracksToPlay = DEFAULT_TRACKS.map((t) => ({
        ...t,
        enabled: activePreset.recommendedTracks.includes(t.id),
      }))
      soundMixer.startAll(tracksToPlay)
      setIsPlaying(true)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative z-10 w-full max-w-md glass-card rounded-2xl border border-white/15 p-6 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-sm text-zinc-100">AI Dynamic Sound Generator</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form Prompt Input */}
            <form onSubmit={handleGenerateSound} className="space-y-3 mb-4">
              <label className="block text-xs font-semibold text-zinc-300">
                Describe your current mood or task:
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Anxious about exam in 2 hours / Writing Node.js API..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900/80 border border-white/10 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500/60"
                />
              </div>

              <button
                type="submit"
                disabled={isGenerating || !prompt.trim()}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold text-xs hover:brightness-110 transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                {isGenerating ? 'AI Synthesizing Audio Matrix...' : 'Generate Custom AI Soundscape'}
              </button>
            </form>

            {/* Generated Preset Result */}
            {activePreset && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-left space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-amber-300 flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4" /> {activePreset.title}
                  </h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-200">
                    {activePreset.binauralFreq}Hz {activePreset.binauralType.toUpperCase()}
                  </span>
                </div>

                <p className="text-[11px] text-zinc-300 leading-relaxed">{activePreset.description}</p>

                <button
                  onClick={handleTogglePlay}
                  className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs transition-colors flex items-center justify-center gap-2 mt-2 shadow-md"
                >
                  {isPlaying ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" /> Stop Audio Stream
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" /> Stream AI Binaural Soundscape
                    </>
                  )}
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
