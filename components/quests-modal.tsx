'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Target, Coins, Sparkles, Check, X, Award } from 'lucide-react'
import { gamification, type Quest } from '@/lib/gamification'

interface QuestsModalProps {
  isOpen: boolean
  onClose: () => void
  quests: Quest[]
  onUpdateGamification: () => void
}

export function QuestsModal({
  isOpen,
  onClose,
  quests,
  onUpdateGamification,
}: QuestsModalProps) {
  const handleClaim = (questId: string) => {
    const success = gamification.claimQuest(questId)
    if (success) {
      onUpdateGamification()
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
            className="relative z-10 w-full max-w-md glass-card rounded-2xl border border-white/10 p-6 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" />
                <h3 className="font-semibold text-base text-zinc-100">Daily Missions & Quests</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quests List */}
            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
              {quests.map((q) => {
                const isComplete = q.progress >= q.goal
                const percent = Math.min(100, Math.round((q.progress / q.goal) * 100))

                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-xl border transition-all ${
                      q.claimed
                        ? 'bg-zinc-950/40 border-white/5 opacity-60'
                        : isComplete
                        ? 'bg-emerald-500/10 border-emerald-500/30'
                        : 'bg-zinc-900/60 border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <h4 className="font-bold text-xs text-white flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        {q.title}
                      </h4>

                      {/* Reward Badge */}
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                        <Coins className="w-3 h-3 text-amber-400" />
                        +{q.rewardCoins} 🪙 & +{q.rewardXp} XP
                      </div>
                    </div>

                    <p className="text-[11px] text-zinc-400 mb-3">{q.description}</p>

                    {/* Progress Bar & Claim Button */}
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div className="flex-1">
                        <div className="flex justify-between text-[10px] font-mono text-zinc-400 mb-1">
                          <span>Progress</span>
                          <span>
                            {q.progress}/{q.goal} ({percent}%)
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 rounded-full transition-all duration-300"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>

                      {q.claimed ? (
                        <span className="text-[11px] font-semibold text-zinc-500 px-3 py-1 bg-zinc-800 rounded-lg">
                          Claimed
                        </span>
                      ) : isComplete ? (
                        <button
                          onClick={() => handleClaim(q.id)}
                          className="flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs transition-transform active:scale-95 shadow-md"
                        >
                          <Sparkles className="w-3.5 h-3.5" /> Claim!
                        </button>
                      ) : (
                        <span className="text-[10px] text-zinc-500 px-2.5 py-1 bg-zinc-900 border border-white/5 rounded-lg">
                          In Progress
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
