'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Globe, Users, X, Sparkles, Flame, Radio } from 'lucide-react'

interface PlanetaryGlobeModalProps {
  isOpen: boolean
  onClose: () => void
}

interface PulseBeacon {
  id: string
  city: string
  lat: number
  lng: number
  focusers: number
}

const BEACONS: PulseBeacon[] = [
  { id: '1', city: 'Dhaka', lat: 23.81, lng: 90.41, focusers: 1420 },
  { id: '2', city: 'Tokyo', lat: 35.67, lng: 139.65, focusers: 2840 },
  { id: '3', city: 'San Francisco', lat: 37.77, lng: -122.41, focusers: 3100 },
  { id: '4', city: 'London', lat: 51.5, lng: -0.12, focusers: 2150 },
  { id: '5', city: 'Berlin', lat: 52.52, lng: 13.4, focusers: 1780 },
]

export function PlanetaryGlobeModal({ isOpen, onClose }: PlanetaryGlobeModalProps) {
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    if (!isOpen) return
    const timer = setInterval(() => {
      setRotation((prev) => (prev + 1) % 360)
    }, 50)
    return () => clearInterval(timer)
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative z-10 w-full max-w-lg glass-card rounded-2xl border border-white/15 p-6 shadow-2xl overflow-hidden text-center"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-cyan-400" />
                <h3 className="font-semibold text-sm text-zinc-100">Planetary Attention Grid</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Live Count Counter */}
            <div className="flex items-center justify-center gap-2 mb-4 p-2.5 rounded-xl bg-cyan-500/15 border border-cyan-500/30">
              <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="font-mono text-xs font-bold text-cyan-300">
                12,480 Minds Focusing Worldwide Right Now
              </span>
            </div>

            {/* 3D SVG Animated Globe Graphic */}
            <div className="relative w-64 h-64 mx-auto my-4 flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
                <defs>
                  <radialGradient id="globeGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#0891b2" />
                    <stop offset="70%" stopColor="#0e7490" />
                    <stop offset="100%" stopColor="#155e75" />
                  </radialGradient>
                </defs>

                {/* Outer Glow */}
                <circle cx="100" cy="100" r="80" fill="url(#globeGrad)" opacity="0.3" filter="blur(8px)" />

                {/* Main Sphere */}
                <circle cx="100" cy="100" r="75" fill="url(#globeGrad)" stroke="#22d3ee" strokeWidth="1.5" />

                {/* Rotating Latitude/Longitude Grid Lines */}
                <g style={{ transformOrigin: '100px 100px', transform: `rotate(${rotation}deg)` }}>
                  <ellipse cx="100" cy="100" rx="75" ry="30" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                  <ellipse cx="100" cy="100" rx="75" ry="55" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                  <line x1="100" y1="25" x2="100" y2="175" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                  <line x1="25" y1="100" x2="175" y2="100" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

                  {/* Pulsing Light Beacons over Hubs */}
                  <circle cx="120" cy="70" r="4" fill="#fbbf24" className="animate-ping" />
                  <circle cx="120" cy="70" r="3" fill="#f59e0b" />

                  <circle cx="80" cy="110" r="4" fill="#22c55e" className="animate-ping" />
                  <circle cx="80" cy="110" r="3" fill="#16a34a" />

                  <circle cx="140" cy="120" r="4" fill="#a855f7" className="animate-ping" />
                  <circle cx="140" cy="120" r="3" fill="#9333ea" />
                </g>
              </svg>
            </div>

            {/* City Focus Stats Table */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-left">
              {BEACONS.map((b) => (
                <div key={b.id} className="p-2 rounded-xl bg-zinc-900/60 border border-white/5 flex items-center justify-between">
                  <div>
                    <h5 className="font-semibold text-xs text-white">{b.city}</h5>
                    <span className="text-[10px] text-cyan-400 font-mono">{b.focusers} active</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
