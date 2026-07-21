'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, Share2, Copy, Check, X, Award, Flame } from 'lucide-react'

interface ProofOfWorkModalProps {
  isOpen: boolean
  onClose: () => void
  userLevel: number
  userHours: number
}

export function ProofOfWorkModal({
  isOpen,
  onClose,
  userLevel,
  userHours,
}: ProofOfWorkModalProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyPoP = () => {
    navigator.clipboard.writeText(`Verified ashfocus.co PoP: ${userHours.toFixed(1)} Focus Hours | Level ${userLevel} Focus Master | https://ashfocus.co.app/proof/pop-${Date.now()}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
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
            className="relative z-10 w-full max-w-md glass-card rounded-2xl border border-purple-500/40 p-6 shadow-2xl overflow-hidden text-center"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-purple-400" />
                <h3 className="font-semibold text-sm text-zinc-100">Proof of Productivity (PoP) Verified Card</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Verified Badge Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-950/70 via-zinc-900 to-indigo-950/70 border border-purple-500/40 shadow-2xl mb-4 text-left relative overflow-hidden">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Verified Focus Profile</h4>
                    <span className="text-[10px] font-mono text-purple-300">ID: POP-VERIFIED-982</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  VERIFIED ✓
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 my-3 font-mono">
                <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-[10px] text-zinc-400">TOTAL HOURS</span>
                  <h5 className="font-bold text-base text-purple-300">{userHours.toFixed(1)} hrs</h5>
                </div>
                <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-[10px] text-zinc-400">FOCUS RANK</span>
                  <h5 className="font-bold text-base text-amber-300">Level {userLevel}</h5>
                </div>
              </div>

              <p className="text-[11px] text-zinc-300 leading-relaxed italic">
                &quot;I spent {userHours.toFixed(1)} verified focus hours building high-performance architecture this month.&quot;
              </p>
            </div>

            <button
              onClick={handleCopyPoP}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold text-xs hover:brightness-110 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'PoP Verified Link Copied!' : 'Copy Verified PoP Link for Resume'}</span>
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
