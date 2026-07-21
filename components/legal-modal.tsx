'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, FileText, Info, Mail, X } from 'lucide-react'

export type LegalTab = 'privacy' | 'terms' | 'about' | 'contact'

interface LegalModalProps {
  isOpen: boolean
  onClose: () => void
  initialTab?: LegalTab
}

export function LegalModal({ isOpen, onClose, initialTab = 'privacy' }: LegalModalProps) {
  const [tab, setTab] = useState<LegalTab>(initialTab)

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
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative z-10 w-full max-w-2xl glass-card rounded-2xl border border-white/15 p-6 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col text-left font-sans"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <h3 className="font-bold text-sm text-zinc-100 uppercase tracking-wider flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-400" /> ashfocus.co Legal & Information Center
              </h3>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Nav Tabs */}
            <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2 overflow-x-auto scrollbar-none">
              <button
                type="button"
                onClick={() => setTab('privacy')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${tab === 'privacy' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'text-zinc-400 hover:text-white'
                  }`}
              >
                <Shield className="w-3.5 h-3.5" /> Privacy Policy
              </button>

              <button
                type="button"
                onClick={() => setTab('terms')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${tab === 'terms' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'text-zinc-400 hover:text-white'
                  }`}
              >
                <FileText className="w-3.5 h-3.5" /> Terms of Service
              </button>

              <button
                type="button"
                onClick={() => setTab('about')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${tab === 'about' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'text-zinc-400 hover:text-white'
                  }`}
              >
                <Info className="w-3.5 h-3.5" /> About Us
              </button>

              <button
                type="button"
                onClick={() => setTab('contact')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${tab === 'contact' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'text-zinc-400 hover:text-white'
                  }`}
              >
                <Mail className="w-3.5 h-3.5" /> Contact Us
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-4 text-xs text-zinc-300 leading-relaxed font-sans">
              {tab === 'privacy' && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-amber-400">Privacy Policy</h4>
                  <p>
                    Welcome to ashfocus.co. We respect your privacy and are committed to protecting your personal data. This privacy policy explains how we handle your information when you use our gamified Pomodoro web application.
                  </p>
                  <h5 className="font-bold text-zinc-100">1. Data We Collect</h5>
                  <p>
                    We collect minimal necessary information including your IP address for security & regional customization, local session statistics, and optional Google account details if you choose to sign in.
                  </p>
                  <h5 className="font-bold text-zinc-100">2. Cookies & Advertising</h5>
                  <p>
                    ashfocus.co utilizes local storage for saving your gamification progress and theme settings. Third-party vendors, including Google AdSense, use cookies to serve ads based on prior visits to our website.
                  </p>
                </div>
              )}

              {tab === 'terms' && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-amber-400">Terms of Service</h4>
                  <p>
                    By accessing or using ashfocus.co, you agree to be bound by these Terms of Service. If you do not agree, please discontinue using the web application.
                  </p>
                  <h5 className="font-bold text-zinc-100">1. License & Usage</h5>
                  <p>
                    ashfocus.co grants you a personal, non-exclusive, non-transferable license to use our web app for personal productivity and focus management.
                  </p>
                  <h5 className="font-bold text-zinc-100">2. PRO Subscription & Payments</h5>
                  <p>
                    PRO passes provide enhanced features such as ad-free experience, 3x multipliers, and AI soundscapes. All transactions processed via Lemon Squeezy or local gateways are final and subject to our refund guidelines.
                  </p>
                </div>
              )}

              {tab === 'about' && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-amber-400">About ashfocus.co</h4>
                  <p>
                    ashfocus.co is an all-in-one gamified productivity workspace engineered to eliminate digital distraction and make deep focus enjoyable.
                  </p>
                  <p>
                    Combining the proven 25-minute Pomodoro Technique with 3D virtual pet companions, Solfeggio 432Hz AI soundscapes, multiplayer World Boss Raids, and Seamless Lofi streaming, ashfocus.co empowers students, developers, and creators worldwide to crush their daily goals.
                  </p>
                </div>
              )}

              {tab === 'contact' && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-amber-400">Contact & Support</h4>
                  <p>
                    Have questions, feature requests, or partnership inquiries? Reach out to our team directly:
                  </p>
                  <div className="p-3 rounded-xl bg-zinc-900 border border-white/10 space-y-2">
                    <p>📧 Email: <span className="text-amber-300 font-mono">support@nongorplay.live</span></p>
                    <p>💬 Telegram Support: <span className="text-amber-300 font-mono">@ashfocus.co_support</span></p>
                    <p>🌐 Web: <span className="text-amber-300 font-mono">https://nongorplay.live</span></p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
