'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Check, X, Compass, Moon, Coffee, Terminal, Trees } from 'lucide-react'
import type { EnvironmentId } from '@/components/environment-selector'

interface PersonaQuizModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectEnvironment: (env: EnvironmentId) => void
}

export function PersonaQuizModal({
  isOpen,
  onClose,
  onSelectEnvironment,
}: PersonaQuizModalProps) {
  const [step, setStep] = useState(1)
  const [persona, setPersona] = useState<EnvironmentId>('cyberpunk-rain')
  const [completed, setCompleted] = useState(false)

  const handleChoosePersona = (env: EnvironmentId) => {
    setPersona(env)
    setCompleted(true)
    onSelectEnvironment(env)
  }

  const handleFinish = () => {
    setStep(1)
    setCompleted(false)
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
                <Compass className="w-5 h-5 text-purple-400" />
                <h3 className="font-semibold text-sm text-zinc-100">Focus Persona Onboarding</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!completed ? (
              <div>
                <p className="text-xs text-zinc-300 font-semibold mb-3">
                  Discover your Focus Archetype and auto-preset your workspace:
                </p>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <button
                    onClick={() => handleChoosePersona('cyberpunk-rain')}
                    className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/30 hover:border-cyan-400 transition-all text-left flex flex-col items-start gap-2 group"
                  >
                    <Terminal className="w-5 h-5 text-cyan-400" />
                    <div>
                      <h4 className="font-bold text-xs text-white">Cyberpunk Hacker</h4>
                      <p className="text-[10px] text-zinc-400">Night coding & rain</p>
                    </div>
                  </button>

                  <button
                    onClick={() => handleChoosePersona('pixel-cafe')}
                    className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 hover:border-amber-400 transition-all text-left flex flex-col items-start gap-2 group"
                  >
                    <Coffee className="w-5 h-5 text-amber-400" />
                    <div>
                      <h4 className="font-bold text-xs text-white">Cozy Coffee Lover</h4>
                      <p className="text-[10px] text-zinc-400">Warm cafe & lo-fi</p>
                    </div>
                  </button>

                  <button
                    onClick={() => handleChoosePersona('space-nebula')}
                    className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30 hover:border-purple-400 transition-all text-left flex flex-col items-start gap-2 group"
                  >
                    <Moon className="w-5 h-5 text-purple-400" />
                    <div>
                      <h4 className="font-bold text-xs text-white">Night Owl Coder</h4>
                      <p className="text-[10px] text-zinc-400">Deep cosmic focus</p>
                    </div>
                  </button>

                  <button
                    onClick={() => handleChoosePersona('forest-cabin')}
                    className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 hover:border-emerald-400 transition-all text-left flex flex-col items-start gap-2 group"
                  >
                    <Trees className="w-5 h-5 text-emerald-400" />
                    <div>
                      <h4 className="font-bold text-xs text-white">Zen Nature Explorer</h4>
                      <p className="text-[10px] text-zinc-400">Cabin & fireflies</p>
                    </div>
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-4 flex flex-col items-center gap-3">
                <div className="p-3 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 animate-pulse">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-base text-white">Persona Configured!</h4>
                <p className="text-xs text-zinc-300">
                  Your workspace theme, ambient audio mixer, and pet companion are now preset to match your Persona!
                </p>
                <button
                  onClick={handleFinish}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold text-xs transition-transform active:scale-95 shadow-lg"
                >
                  Enter Your ashfocus.co Workspace!
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
