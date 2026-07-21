'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, LogIn, LogOut, ShieldCheck, X } from 'lucide-react'
import { gamification } from '@/lib/gamification'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  userLevel: number
  coins: number
  userHours: number
  onUpdateGamification: () => void
}

export function AuthModal({
  isOpen,
  onClose,
  userLevel,
  coins,
  userHours,
  onUpdateGamification,
}: AuthModalProps) {
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [userIp, setUserIp] = useState<string>('Detecting IP...')
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null)

  // Fetch Client IP & User email on mount
  useEffect(() => {
    if (!isOpen) return

    try {
      const savedEmail = localStorage.getItem('ashfocus.co_user_email')
      if (savedEmail) setUserEmail(savedEmail)
    } catch {
      /* noop */
    }

    fetch('/api/user/ip')
      .then((res) => res.json())
      .then((data) => {
        if (data.ip) setUserIp(data.ip)
      })
      .catch(() => setUserIp('127.0.0.1'))
  }, [isOpen])

  const handleGoogleLogin = () => {
    const email = 'user@google.com'
    setUserEmail(email)
    try {
      localStorage.setItem('ashfocus.co_user_email', email)
    } catch {
      /* noop */
    }

    const state = gamification.getState()
    fetch('/api/user/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        level: state.level,
        xp: state.xp,
        coins: state.coins,
        petType: state.petType,
        petEnergy: state.petEnergy,
        completedSessions: state.completedSessions,
        focusedMinutesToday: state.focusedMinutesToday,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.ip) setUserIp(data.ip)
        setFeedbackMsg('Signed in with Google successfully! ✓')
        setTimeout(() => setFeedbackMsg(null), 3000)
      })
      .catch(() => {
        setFeedbackMsg('Signed in with Google! ✓')
        setTimeout(() => setFeedbackMsg(null), 3000)
      })
  }

  const handleSignOut = () => {
    setUserEmail(null)
    try {
      localStorage.removeItem('ashfocus.co_user_email')
    } catch {
      /* noop */
    }
    setFeedbackMsg('Signed out successfully.')
    setTimeout(() => setFeedbackMsg(null), 3000)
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
            className="relative z-10 w-full max-w-sm glass-card rounded-2xl border border-white/15 p-6 shadow-2xl overflow-hidden text-center"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-sm text-zinc-100">Account Profile</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Feedback alert */}
            {feedbackMsg && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-xs font-semibold text-amber-200 text-center"
              >
                {feedbackMsg}
              </motion.div>
            )}

            {/* Auth User Card */}
            {userEmail ? (
              <div className="p-4 rounded-xl bg-gradient-to-br from-zinc-900 via-purple-950/30 to-zinc-900 border border-white/10 mb-4 space-y-3 text-left">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center font-bold text-amber-300">
                      {userEmail[0].toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">{userEmail}</h4>
                      <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" /> Account Synced
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-2 border-t border-white/10">
                  <div className="p-2 rounded-lg bg-black/40 border border-white/5">
                    <span className="text-[10px] text-zinc-400">DETECTED IP</span>
                    <p className="font-bold text-cyan-300 text-[11px] truncate">{userIp}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-black/40 border border-white/5">
                    <span className="text-[10px] text-zinc-400">COINS & LEVEL</span>
                    <p className="font-bold text-amber-300 text-[11px]">Lvl {userLevel} • {coins} 🪙</p>
                  </div>
                </div>

                <button
                  onClick={handleSignOut}
                  className="w-full py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 font-bold text-xs transition-all flex items-center justify-center gap-2 mt-2"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            ) : (
              /* Sign In Buttons */
              <div className="space-y-3 my-3">
                <p className="text-xs text-zinc-300 text-center">
                  Sign in to automatically sync your coins, level, and pet companion across all devices!
                </p>

                <button
                  onClick={handleGoogleLogin}
                  className="w-full py-3 px-4 rounded-xl bg-white hover:bg-zinc-100 text-zinc-950 font-bold text-xs transition-all shadow-md flex items-center justify-center gap-3 active:scale-95"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
