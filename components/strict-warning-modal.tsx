'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Eye, EyeOff, Coins, Check, X } from 'lucide-react'

interface StrictWarningModalProps {
  isOpen: boolean
  countdown: number
  onReturn: () => void
}

export function StrictWarningModal({ isOpen, countdown, onReturn }: StrictWarningModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-red-950/80 backdrop-blur-xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative z-10 w-full max-w-sm glass-card border border-red-500/50 p-6 rounded-2xl shadow-2xl text-center"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="p-3 rounded-full bg-red-500/20 text-red-400 border border-red-500/40 animate-ping">
                <AlertTriangle className="w-8 h-8" />
              </div>

              <h3 className="font-bold text-lg text-red-200">Hardcore Tab-Lock Warning!</h3>
              <p className="text-xs text-zinc-300">
                You left the ashfocus.co workspace during a active Focus session! Return immediately or your session will reset.
              </p>

              {/* Countdown Digits */}
              <div className="font-mono text-6xl font-extrabold text-red-400 my-2 animate-bounce">
                {countdown}s
              </div>

              <button
                onClick={onReturn}
                className="w-full py-2.5 rounded-xl bg-red-500 hover:bg-red-400 text-zinc-950 font-bold text-xs transition-transform active:scale-95 shadow-lg"
              >
                Return to Focus Session Now!
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

interface EyeRestModalProps {
  isOpen: boolean
  onClose: () => void
  onClaim: () => void
}

export function EyeRestModal({ isOpen, onClose, onClaim }: EyeRestModalProps) {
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
            className="relative z-10 w-full max-w-sm glass-card border border-cyan-500/30 p-6 rounded-2xl shadow-2xl text-center"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="p-3 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                <Eye className="w-8 h-8" />
              </div>

              <h3 className="font-bold text-base text-cyan-200">Anti-Burnout: Eye Rest & Stretch!</h3>
              <p className="text-xs text-zinc-300">
                You have been focusing hard for over 2 hours! Take 5 minutes to look 20 feet away, stretch your shoulders, and drink water.
              </p>

              <button
                onClick={() => {
                  onClaim()
                  onClose()
                }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 text-zinc-950 font-bold text-xs transition-transform active:scale-95 shadow-lg flex items-center justify-center gap-1.5"
              >
                <Coins className="w-4 h-4" /> Take Break & Claim +30 Coins!
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
