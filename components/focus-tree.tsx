'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, AlertCircle, Heart, Dog, Cat, TreeDeciduous, Zap } from 'lucide-react'
import type { PetType } from '@/lib/gamification'

interface FocusPetProps {
  progress: number // 0 to 100
  isRunning: boolean
  sessionType: 'focus' | 'shortBreak' | 'longBreak'
  accent?: string
  petEnergy?: number
  petType?: PetType
  onSelectPetType?: (type: PetType) => void
}

function playPetChime(type: PetType) {
  if (typeof window === 'undefined') return
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new AudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)

    if (type === 'shiba') {
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(350, ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.08)
      osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.18)
      gain.gain.setValueAtTime(0.3, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 0.2)
    } else if (type === 'cat') {
      osc.type = 'sine'
      osc.frequency.setValueAtTime(400, ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.15)
      osc.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.3)
      gain.gain.setValueAtTime(0.25, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.32)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 0.32)
    } else {
      osc.type = 'sine'
      osc.frequency.setValueAtTime(880, ctx.currentTime)
      gain.gain.setValueAtTime(0.3, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 0.8)
    }
  } catch {
    /* noop */
  }
}

export function FocusTree({
  progress,
  isRunning,
  sessionType,
  accent = '#f59e0b',
  petEnergy = 85,
  petType = 'shiba',
  onSelectPetType,
}: FocusPetProps) {
  const [selectedPet, setSelectedPet] = useState<PetType>(petType)
  const [equippedToys, setEquippedToys] = useState<string[]>([])
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ashfocus.co_equipped_toys')
      if (saved) setEquippedToys(JSON.parse(saved))
    } catch {
      /* noop */
    }
  }, [])

  const handleSwitchPet = (type: PetType) => {
    setSelectedPet(type)
    if (onSelectPetType) onSelectPetType(type)
  }

  const handlePetClick = (e: React.MouseEvent) => {
    playPetChime(selectedPet)

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newHeart = { id: Date.now(), x, y }
    setHearts((prev) => [...prev.slice(-4), newHeart])

    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== newHeart.id))
    }, 1200)
  }

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Radial Glow */}
      <div
        className="absolute inset-0 rounded-full blur-2xl opacity-25 pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(circle, ${accent} 0%, transparent 70%)`,
        }}
      />

      {/* Pet Selector Tabs */}
      <div className="flex items-center gap-1 mb-1 p-0.5 rounded-full bg-zinc-900/80 border border-white/10 backdrop-blur-md">
        <button
          onClick={() => handleSwitchPet('shiba')}
          className={`p-1 rounded-full text-[10px] transition-colors ${selectedPet === 'shiba' ? 'bg-amber-500 text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white'
            }`}
          title="Shiba Inu Focus Companion"
        >
          <Dog className="w-3 h-3" />
        </button>
        <button
          onClick={() => handleSwitchPet('cat')}
          className={`p-1 rounded-full text-[10px] transition-colors ${selectedPet === 'cat' ? 'bg-amber-500 text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white'
            }`}
          title="Cozy Focus Cat"
        >
          <Cat className="w-3 h-3" />
        </button>
        <button
          onClick={() => handleSwitchPet('bonsai')}
          className={`p-1 rounded-full text-[10px] transition-colors ${selectedPet === 'bonsai' ? 'bg-amber-500 text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white'
            }`}
          title="Zen Bonsai Tree"
        >
          <TreeDeciduous className="w-3 h-3" />
        </button>
      </div>

      {/* Interactive 3D Pet Container */}
      <div
        onClick={handlePetClick}
        className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center cursor-pointer select-none group"
      >
        {/* Floating Heart Particles from Click */}
        {hearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 1, scale: 0.5, y: 0 }}
            animate={{ opacity: 0, scale: 1.4, y: -40 }}
            transition={{ duration: 1 }}
            className="absolute z-30 text-rose-400 pointer-events-none"
            style={{ left: h.x, top: h.y }}
          >
            ❤️
          </motion.div>
        ))}

        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl overflow-visible">
          <defs>
            <radialGradient id="shibaFur" cx="40%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="80%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#b45309" />
            </radialGradient>
            <radialGradient id="shibaMuzzle" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff" />
              <stop offset="100%" stopColor="#fef3c7" />
            </radialGradient>
            <radialGradient id="catFur" cx="40%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#4f46e5" />
            </radialGradient>
          </defs>

          {/* PET 1: SHIBA INU DOG 🐕 */}
          {selectedPet === 'shiba' && (
            <g>
              <motion.path
                d="M 145 135 Q 175 110 160 85"
                fill="none"
                stroke="url(#shibaFur)"
                strokeWidth="16"
                strokeLinecap="round"
                animate={isRunning ? { rotate: [0, 15, -10, 0] } : {}}
                transition={{ duration: 0.6, repeat: Infinity }}
              />

              <ellipse cx="100" cy="155" rx="55" ry="25" fill="#18181b" stroke="#3f3f46" strokeWidth="2" />
              <circle cx="100" cy="110" r="45" fill="url(#shibaFur)" />

              <polygon points="65,85 55,45 85,70" fill="url(#shibaFur)" />
              <polygon points="68,82 60,52 82,72" fill="#fed7aa" />

              <polygon points="135,85 145,45 115,70" fill="url(#shibaFur)" />
              <polygon points="132,82 140,52 118,72" fill="#fed7aa" />

              <ellipse cx="100" cy="120" rx="22" ry="16" fill="url(#shibaMuzzle)" />
              <ellipse cx="100" cy="112" rx="7" ry="5" fill="#18181b" />

              {isRunning ? (
                <>
                  <ellipse cx="82" cy="102" rx="5" ry="6" fill="#18181b" />
                  <ellipse cx="118" cy="102" rx="5" ry="6" fill="#18181b" />
                  <circle cx="84" cy="100" r="2" fill="#fff" />
                  <circle cx="120" cy="100" r="2" fill="#fff" />
                </>
              ) : (
                <>
                  <path d="M 76 104 Q 82 110 88 104" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 112 104 Q 118 110 124 104" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                </>
              )}

              <path d="M 70 142 Q 100 152 130 142" fill="none" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" />
              <circle cx="100" cy="148" r="5" fill="#fbbf24" />
            </g>
          )}

          {/* PET 2: COZY CYBER CAT 🐱 */}
          {selectedPet === 'cat' && (
            <g>
              <ellipse cx="100" cy="155" rx="50" ry="22" fill="#18181b" stroke="#3f3f46" strokeWidth="2" />
              <circle cx="100" cy="110" r="42" fill="url(#catFur)" />

              <polygon points="65,80 50,45 80,68" fill="url(#catFur)" />
              <polygon points="68,78 55,52 78,70" fill="#c7d2fe" />

              <polygon points="135,80 150,45 120,68" fill="url(#catFur)" />
              <polygon points="132,78 145,52 122,70" fill="#c7d2fe" />

              <line x1="60" y1="118" x2="35" y2="114" stroke="#a5b4fc" strokeWidth="2" />
              <line x1="60" y1="124" x2="35" y2="128" stroke="#a5b4fc" strokeWidth="2" />
              <line x1="140" y1="118" x2="165" y2="114" stroke="#a5b4fc" strokeWidth="2" />
              <line x1="140" y1="124" x2="165" y2="128" stroke="#a5b4fc" strokeWidth="2" />

              {isRunning ? (
                <>
                  <ellipse cx="80" cy="105" rx="6" ry="8" fill="#22c55e" />
                  <ellipse cx="120" cy="105" rx="6" ry="8" fill="#22c55e" />
                  <ellipse cx="80" cy="105" rx="2" ry="6" fill="#18181b" />
                  <ellipse cx="120" cy="105" rx="2" ry="6" fill="#18181b" />
                </>
              ) : (
                <>
                  <path d="M 74 106 Q 80 112 86 106" fill="none" stroke="#e0e7ff" strokeWidth="3" />
                  <path d="M 114 106 Q 120 112 126 106" fill="none" stroke="#e0e7ff" strokeWidth="3" />
                </>
              )}
            </g>
          )}

          {/* PET 3: ZEN BONSAI 🪴 */}
          {selectedPet === 'bonsai' && (
            <g>
              <path d="M 60 160 L 140 160 L 130 185 L 70 185 Z" fill="#27272a" stroke="#3f3f46" strokeWidth="3" />
              <ellipse cx="100" cy="160" rx="40" ry="8" fill="#3f2e21" />
              <path d="M 100 160 C 92 135 108 115 98 90" fill="none" stroke="#78350f" strokeWidth="7" strokeLinecap="round" />
              <circle cx="98" cy="85" r="28" fill="#22c55e" opacity="0.9" />
              <circle cx="115" cy="95" r="20" fill="#16a34a" />
              <circle cx="80" cy="98" r="20" fill="#4ade80" />
            </g>
          )}

          {/* EQUIPPED TOYS & ACCESSORIES */}
          {equippedToys.includes('headphones') && (
            <g>
              <path d="M 50 100 A 50 50 0 0 1 150 100" fill="none" stroke="#a855f7" strokeWidth="8" strokeLinecap="round" />
              <rect x="42" y="90" width="12" height="22" rx="4" fill="#06b6d4" />
              <rect x="146" y="90" width="12" height="22" rx="4" fill="#06b6d4" />
            </g>
          )}
          {equippedToys.includes('bone') && (
            <g>
              <text x="145" y="165" fontSize="24">
                🦴
              </text>
            </g>
          )}
          {equippedToys.includes('lamp') && (
            <g>
              <text x="25" y="165" fontSize="24">
                🏮
              </text>
            </g>
          )}
          {equippedToys.includes('scratcher') && (
            <g>
              <text x="145" y="140" fontSize="22">
                🐈
              </text>
            </g>
          )}

          {/* Floating Sparkles & Hearts when running */}
          {isRunning && (
            <g>
              <motion.circle
                cx="65"
                cy="60"
                r="3"
                fill="#f472b6"
                animate={{ y: [-5, -20], opacity: [1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.circle
                cx="135"
                cy="65"
                r="3"
                fill="#fbbf24"
                animate={{ y: [-5, -20], opacity: [1, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: 0.5 }}
              />
            </g>
          )}

          {/* Sleep ZzZ when paused */}
          {!isRunning && (
            <motion.text
              x="135"
              y="70"
              fill="#a1a1aa"
              fontSize="18"
              fontWeight="bold"
              fontFamily="monospace"
              animate={{ y: [-5, -15], opacity: [0.4, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ZzZ
            </motion.text>
          )}
        </svg>

        {!isRunning && sessionType === 'focus' && progress > 0 && progress < 100 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 right-0 bg-amber-500/90 text-zinc-950 font-semibold text-[9px] px-1.5 py-0.5 rounded-full flex items-center gap-1 shadow-md backdrop-blur-md border border-amber-300/40 animate-pulse"
          >
            <AlertCircle className="w-2.5 h-2.5" /> Resting
          </motion.div>
        )}
      </div>

      {/* Energy & Happiness Status Bar */}
      <div className="mt-1 flex flex-col items-center gap-1">
        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-900/80 border border-white/10 backdrop-blur-md text-[10px] font-semibold text-zinc-200">
          <Zap className="w-3 h-3 text-amber-400" />
          <span>Energy {petEnergy}%</span>
          <div className="w-12 h-1.5 bg-zinc-800 rounded-full overflow-hidden border border-white/10">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${petEnergy}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
