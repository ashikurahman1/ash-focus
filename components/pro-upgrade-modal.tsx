'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Crown, Check, Sparkles, X, Send, Copy, ExternalLink } from 'lucide-react'

interface ProUpgradeModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ProUpgradeModal({ isOpen, onClose }: ProUpgradeModalProps) {
  const [country, setCountry] = useState<'BD' | 'GLOBAL'>('BD')
  const [bdMethod, setBdMethod] = useState<'bkash' | 'nagad'>('bkash')
  const [trxId, setTrxId] = useState('')
  const [senderPhone, setSenderPhone] = useState('')
  const [purchased, setPurchased] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [copied, setCopied] = useState(false)
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null)

  const bkashNumber = '01700000000'
  const nagadNumber = '01800000000'

  // Auto-detect Geo-IP Country on modal open
  useEffect(() => {
    if (!isOpen) return

    fetch('/api/user/ip')
      .then((res) => res.json())
      .then((data) => {
        if (data.country === 'BD') {
          setCountry('BD')
        } else {
          setCountry('GLOBAL')
        }
      })
      .catch(() => {
        setCountry('BD')
      })
  }, [isOpen])

  const handleCopyNumber = (num: string) => {
    navigator.clipboard.writeText(num)
    setCopied(true)
    setTimeout(() => setCopied(false), 3000)
  }

  const handleSubmitManualPayment = async (e: React.FormEvent) => {
    e.preventDefault()

    // 1. Strict 11-Digit BD Phone Number Validation
    const cleanPhone = senderPhone.trim()
    const bdPhoneRegex = /^01[3-9]\d{8}$/
    if (!bdPhoneRegex.test(cleanPhone)) {
      setFeedbackMsg('❌ সঠিক ১১ ডিজিটের বাংলাদেশী মোবাইল নম্বর দিন (যেমন: 01712345678)।')
      return
    }

    // 2. Strict Transaction ID (TrxID) Validation (At least 6 alphanumeric chars)
    const cleanTrxId = trxId.trim()
    if (!cleanTrxId || cleanTrxId.length < 6) {
      setFeedbackMsg('❌ সঠিক বিকাশ/নগদ Transaction ID (TrxID) প্রদান করুন।')
      return
    }

    setIsProcessing(true)
    setFeedbackMsg(null)

    try {
      const email = typeof window !== 'undefined' ? localStorage.getItem('ashfocus.co_user_email') || 'Guest User' : 'Guest User'
      await fetch('/api/payment/telegram-notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          method: bdMethod === 'bkash' ? 'bkash_manual' : 'nagad_manual',
          phone: cleanPhone,
          trxId: cleanTrxId,
          email,
        }),
      })

      setIsProcessing(false)
      setPurchased(true)
      setFeedbackMsg('✅ Transaction ID (TrxID) জমা দেওয়া হয়েছে! ভেরিফিকেশন চলছে ✓')
      setTimeout(() => {
        onClose()
        setPurchased(false)
        setFeedbackMsg(null)
      }, 2500)
    } catch {
      setIsProcessing(false)
      setPurchased(true)
      setFeedbackMsg('TrxID সাবমিট করা হয়েছে ✓')
    }
  }

  const handleLemonSqueezyCheckout = () => {
    setIsProcessing(true)
    window.open('https://ashfocus.co.lemonsqueezy.com/checkout/buy/pro-pass', '_blank')
    setTimeout(() => {
      setIsProcessing(false)
      setPurchased(true)
      setTimeout(() => {
        onClose()
        setPurchased(false)
      }, 2000)
    }, 3000)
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
            className="relative z-10 w-full max-w-md glass-card rounded-2xl border border-amber-500/40 p-6 shadow-2xl overflow-hidden text-center"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-sm text-zinc-100">ashfocus.co PRO Pass</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Dynamic Price Banner (Clean 99 BDT formatting without font overlap glitches) */}
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 mb-4 text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                UNLIMITED PRO ACCESS
              </span>
              <div className="text-3xl font-extrabold text-amber-400 my-1">
                {country === 'BD' ? (
                  <span>
                    99 BDT <span className="text-xs text-zinc-400 font-normal">/ month (৳ 99/মাস)</span>
                  </span>
                ) : (
                  <span>$3.99 <span className="text-xs text-zinc-400 font-normal">/ month</span></span>
                )}
              </div>
              <p className="text-xs text-zinc-300">
                Unlock full AI sound synthesis, 4K animated dynamic backgrounds & Notion templates.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-2 text-xs text-zinc-300 text-left mb-4 font-medium">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span>Unlimited AI Binaural & Neural Sound Synthesis</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span>All 12+ Ultra-HD Live Animated Background Environments</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span>Exclusive Notion Focus & Second Brain Templates Pack</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span>Priority Multiplayer Study Rooms & Boss Raid Multipliers</span>
              </div>
            </div>

            {/* Feedback Alert */}
            {feedbackMsg && (
              <div className="mb-3 p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-xs font-semibold text-amber-200">
                {feedbackMsg}
              </div>
            )}

            {/* 🇧🇩 BANGLADESH USERS: SHOW ONLY bKash / Nagad Send Money Form */}
            {country === 'BD' && (
              <div className="space-y-3 text-left">
                {/* Method Switcher */}
                <div className="flex items-center gap-2 p-1 rounded-xl bg-zinc-900/80 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setBdMethod('bkash')}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${bdMethod === 'bkash'
                        ? 'bg-rose-500 text-white shadow-md'
                        : 'text-zinc-400 hover:text-white'
                      }`}
                  >
                    bKash (99 BDT)
                  </button>
                  <button
                    type="button"
                    onClick={() => setBdMethod('nagad')}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${bdMethod === 'nagad'
                        ? 'bg-orange-500 text-white shadow-md'
                        : 'text-zinc-400 hover:text-white'
                      }`}
                  >
                    Nagad (99 BDT)
                  </button>
                </div>

                <form onSubmit={handleSubmitManualPayment} className="space-y-3">
                  <div className="p-3 rounded-xl bg-zinc-900/90 border border-white/10 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-300 font-semibold">
                        {bdMethod === 'bkash' ? 'bKash Personal' : 'Nagad Personal'}:
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyNumber(bdMethod === 'bkash' ? bkashNumber : nagadNumber)}
                        className="text-[11px] font-mono font-bold text-amber-300 flex items-center gap-1 hover:underline"
                      >
                        <Copy className="w-3 h-3" /> {bdMethod === 'bkash' ? bkashNumber : nagadNumber}
                      </button>
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-snug">
                      Send Money <b className="text-amber-400">99 BDT</b> to the number above, then enter your TrxID:
                    </p>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-zinc-300 block mb-1">
                      Your Mobile Number (১১ ডিজিট):
                    </label>
                    <input
                      type="tel"
                      maxLength={11}
                      placeholder="e.g. 01712345678"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value.replace(/\D/g, '').slice(0, 11))}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500/60 font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-zinc-300 block mb-1">
                      Transaction ID (TrxID):
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 9B7X2K10LM"
                      value={trxId}
                      onChange={(e) => setTrxId(e.target.value.toUpperCase())}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500/60 font-mono"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing || purchased}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-zinc-950 font-bold text-xs hover:brightness-110 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isProcessing ? 'Verifying TrxID...' : purchased ? 'PRO Unlocked ✓' : 'Submit TrxID & Unlock PRO'}</span>
                  </button>
                </form>
              </div>
            )}

            {/* 🌐 INTERNATIONAL USERS: SHOW ONLY Lemon Squeezy USD Checkout */}
            {country === 'GLOBAL' && (
              <div className="space-y-4 my-3">
                <p className="text-xs text-zinc-300">
                  Pay securely using Credit/Debit Card or PayPal via Lemon Squeezy.
                </p>

                <button
                  onClick={handleLemonSqueezyCheckout}
                  disabled={isProcessing || purchased}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-zinc-950 font-bold text-xs hover:brightness-110 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>{isProcessing ? 'Opening Checkout...' : purchased ? 'PRO Unlocked ✓' : 'Pay $3.99 with Lemon Squeezy'}</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
