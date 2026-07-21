'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift, Coins, Sparkles, X, Check, Zap } from 'lucide-react'
import { gamification } from '@/lib/gamification'

interface MysteryChestModalProps {
  isOpen: boolean
  onClose: () => void
  onUpdateGamification: () => void
}

interface Reward {
  type: 'coins' | 'xp' | 'energy'
  amount: number
  title: string
  icon: string
}

export function MysteryChestModal({
  isOpen,
  onClose,
  onUpdateGamification,
}: MysteryChestModalProps) {
  const [opened, setOpened] = useState(false)
  const [reward, setReward] = useState<Reward | null>(null)

  const handleOpenChest = () => {
    if (opened) return

    // Calculate random reward drop
    const rand = Math.random()
    let droppedReward: Reward

    if (rand < 0.5) {
      const coins = Math.floor(Math.random() * 80) + 50
      droppedReward = { type: 'coins', amount: coins, title: `${coins} Focus Coins`, icon: '🪙' }
    } else if (rand < 0.85) {
      const xp = Math.floor(Math.random() * 200) + 150
      droppedReward = { type: 'xp', amount: xp, title: `${xp} XP Points`, icon: '⭐' }
    } else {
      droppedReward = { type: 'energy', amount: 100, title: 'Full Pet Energy Potion', icon: '🧪' }
    }

    setReward(droppedReward)
    setOpened(true)

    // Award reward to state
    if (droppedReward.type === 'coins') {
      const state = gamification.getState()
      state.coins += droppedReward.amount
      localStorage.setItem('ashfocus.co_gamification_v2', JSON.stringify(state))
    } else if (droppedReward.type === 'xp') {
      const state = gamification.getState()
      state.xp += droppedReward.amount
      localStorage.setItem('ashfocus.co_gamification_v2', JSON.stringify(state))
    } else if (droppedReward.type === 'energy') {
      const state = gamification.getState()
      state.petEnergy = 100
      localStorage.setItem('ashfocus.co_gamification_v2', JSON.stringify(state))
    }

    onUpdateGamification()
  }

  const handleReset = () => {
    setOpened(false)
    setReward(null)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleReset}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative z-10 w-full max-w-sm glass-card rounded-2xl border border-white/15 p-6 shadow-2xl overflow-hidden text-center"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-sm text-zinc-100">Mystery Loot Chest</h3>
              </div>
              <button
                onClick={handleReset}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chest Graphic */}
            <div className="py-6 flex flex-col items-center justify-center">
              {!opened ? (
                <motion.div
                  animate={{ rotate: [-3, 3, -3], scale: [1, 1.05, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="cursor-pointer"
                  onClick={handleOpenChest}
                >
                  <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-amber-600 via-yellow-500 to-amber-300 p-1 shadow-2xl flex items-center justify-center border-2 border-yellow-200">
                    <Gift className="w-12 h-12 text-zinc-950 stroke-[2.5]" />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center gap-2"
                >
                  <span className="text-6xl animate-bounce">{reward?.icon}</span>
                  <h4 className="font-bold text-lg text-amber-300 pt-2">{reward?.title}</h4>
                  <p className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Added to your inventory!
                  </p>
                </motion.div>
              )}
            </div>

            {/* Action Button */}
            {!opened ? (
              <button
                onClick={handleOpenChest}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold text-xs hover:brightness-110 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" /> Tap to Open Mystery Chest!
              </button>
            ) : (
              <button
                onClick={handleReset}
                className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs transition-colors"
              >
                Awesome! Continue Focusing
              </button>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
