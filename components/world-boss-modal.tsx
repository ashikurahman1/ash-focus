'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Swords, Flame, X, Trophy, Sparkles } from 'lucide-react'
import { gamification } from '@/lib/gamification'

interface WorldBossModalProps {
  isOpen: boolean
  onClose: () => void
  onUpdateGamification: () => void
}

export function WorldBossModal({ isOpen, onClose, onUpdateGamification }: WorldBossModalProps) {
  const [bossHp, setBossHp] = useState(64500) // out of 100,000
  const maxHp = 100000
  const [victoryMsg, setVictoryMsg] = useState<string | null>(null)

  useEffect(() => {
    try {
      const savedHp = localStorage.getItem('ashfocus.co_boss_hp')
      if (savedHp) setBossHp(Number(savedHp))
    } catch {
      /* noop */
    }
  }, [])

  const handleAttackBoss = () => {
    const newHp = Math.max(0, bossHp - 1500)
    setBossHp(newHp)
    try {
      localStorage.setItem('ashfocus.co_boss_hp', newHp.toString())
    } catch {
      /* noop */
    }

    if (newHp === 0) {
      const state = gamification.getState()
      state.coins += 1000
      localStorage.setItem('ashfocus.co_gamification_v2', JSON.stringify(state))
      onUpdateGamification()
      setVictoryMsg('🏆 VICTORY! Procrastination Boss Defeated! Earned +1,000 Focus Coins & World Boss Slayer Badge!')
    }
  }

  const hpPercent = Math.round((bossHp / maxHp) * 100)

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
            className="relative z-10 w-full max-w-md glass-card rounded-2xl border border-red-500/30 p-6 shadow-2xl overflow-hidden text-center"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Swords className="w-5 h-5 text-red-400" />
                <h3 className="font-semibold text-sm text-zinc-100">Weekly Co-op World Boss Raid</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {victoryMsg && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-200 text-xs font-bold text-center"
              >
                {victoryMsg}
              </motion.div>
            )}

            {/* Boss Banner */}
            <div className="py-4 flex flex-col items-center gap-3">
              <motion.div
                animate={{ y: [-4, 4, -4], scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl p-4 rounded-3xl bg-red-950/60 border border-red-500/40 shadow-2xl"
              >
                👾
              </motion.div>

              <div>
                <h4 className="font-bold text-base text-red-300">Procrastination Demon</h4>
                <p className="text-xs text-zinc-400">
                  Global Co-op Raid: Every completed focus session damages the boss!
                </p>
              </div>

              {/* Boss Health Bar */}
              <div className="w-full space-y-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-red-400 font-bold">BOSS HP</span>
                  <span className="text-zinc-300">
                    {bossHp.toLocaleString()} / {maxHp.toLocaleString()} ({hpPercent}%)
                  </span>
                </div>

                <div className="w-full h-3 bg-zinc-900 rounded-full border border-red-500/40 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 rounded-full transition-all duration-500"
                    style={{ width: `${hpPercent}%` }}
                  />
                </div>
              </div>

              <button
                onClick={handleAttackBoss}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 text-white font-bold text-xs hover:brightness-110 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 mt-2"
              >
                <Swords className="w-4 h-4" /> Deal Focus Damage (-1,500 HP)!
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
