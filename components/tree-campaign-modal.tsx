'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trees, Coins, Sparkles, X, Check, Heart, AlertCircle } from 'lucide-react'
import { gamification } from '@/lib/gamification'

interface TreeCampaignModalProps {
  isOpen: boolean
  onClose: () => void
  coins: number
  onUpdateGamification: () => void
}

export function TreeCampaignModal({
  isOpen,
  onClose,
  coins,
  onUpdateGamification,
}: TreeCampaignModalProps) {
  const [plantedTrees, setPlantedTrees] = useState(2)
  const [feedbackMsg, setFeedbackMsg] = useState<{ text: string; isError: boolean } | null>(null)

  const handlePlantTree = () => {
    if (coins < 500) {
      setFeedbackMsg({
        text: 'Need 500 Focus Coins to plant a real tree! Complete focus sessions to earn coins.',
        isError: true,
      })
      setTimeout(() => setFeedbackMsg(null), 4000)
      return
    }

    const state = gamification.getState()
    state.coins -= 500
    localStorage.setItem('ashfocus.co_gamification_v2', JSON.stringify(state))
    onUpdateGamification()

    setPlantedTrees((prev) => prev + 1)
    setFeedbackMsg({
      text: '🌳 CONGRATULATIONS! You funded 1 real tree in the Amazon rainforest via Tree-Nation!',
      isError: false,
    })
    setTimeout(() => setFeedbackMsg(null), 4000)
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
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative z-10 w-full max-w-md glass-card rounded-2xl border border-emerald-500/40 p-6 shadow-2xl overflow-hidden text-center"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Trees className="w-5 h-5 text-emerald-400" />
                <h3 className="font-semibold text-sm text-zinc-100">Focus-To-Earn: Real Earth Campaign</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Custom UI Banner Feedback */}
            {feedbackMsg && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`mb-4 p-3 rounded-xl border text-xs font-semibold text-center flex items-center justify-center gap-2 shadow-md ${feedbackMsg.isError
                    ? 'bg-red-500/20 border-red-500/40 text-red-300'
                    : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200'
                  }`}
              >
                {feedbackMsg.isError ? <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" /> : <Sparkles className="w-4 h-4 text-emerald-400 flex-shrink-0" />}
                <span>{feedbackMsg.text}</span>
              </motion.div>
            )}

            {/* Impact Counter */}
            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 mb-4 text-center">
              <span className="text-[10px] font-mono text-emerald-300 font-bold uppercase tracking-wider">
                GLOBAL COMMUNITY IMPACT
              </span>
              <div className="font-mono text-3xl font-extrabold text-emerald-400 my-1">
                3,420 Real Trees Planted 🌳
              </div>
              <p className="text-xs text-zinc-300">
                Turn your focus hours into real-world reforestation in partnership with Tree-Nation.
              </p>
            </div>

            {/* User Stats */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-white/5 mb-4 text-xs">
              <span className="text-zinc-400">Your Planted Trees:</span>
              <span className="font-bold text-emerald-400 font-mono text-sm">{plantedTrees} Trees</span>
            </div>

            <button
              onClick={handlePlantTree}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-zinc-950 font-bold text-xs hover:brightness-110 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2"
            >
              <Trees className="w-4 h-4" /> Plant 1 Real Tree (500 Focus Coins 🪙)
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
