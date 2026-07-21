'use client'

import React, { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Share2, Download, Copy, Check, X, Sparkles, Trophy, Flame } from 'lucide-react'

interface ShareStatsModalProps {
  isOpen: boolean
  onClose: () => void
  todayMinutes: number
  completedFocus: number
  dailyGoal: number
  accent?: string
}

export function ShareStatsModal({
  isOpen,
  onClose,
  todayMinutes,
  completedFocus,
  dailyGoal,
  accent = '#f59e0b',
}: ShareStatsModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [copied, setCopied] = useState(false)

  const hours = (todayMinutes / 60).toFixed(1)
  const streakDays = Math.max(1, Math.min(30, Math.floor(completedFocus / 3) + 1))

  // Render Canvas Card Image when modal opens
  useEffect(() => {
    if (!isOpen) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const w = (canvas.width = 600)
    const h = (canvas.height = 360)

    // Background Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, w, h)
    bgGrad.addColorStop(0, '#090a0f')
    bgGrad.addColorStop(0.5, '#121524')
    bgGrad.addColorStop(1, '#050508')
    ctx.fillStyle = bgGrad
    ctx.fillRect(0, 0, w, h)

    // Accent Glow Orb
    const orbGrad = ctx.createRadialGradient(w - 100, 100, 10, w - 100, 100, 250)
    orbGrad.addColorStop(0, `${accent}44`)
    orbGrad.addColorStop(1, 'transparent')
    ctx.fillStyle = orbGrad
    ctx.fillRect(0, 0, w, h)

    // Border Frame
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)'
    ctx.lineWidth = 4
    ctx.strokeRect(10, 10, w - 20, h - 20)

    // Header Logo & Badge
    ctx.fillStyle = accent
    ctx.font = 'bold 24px sans-serif'
    ctx.fillText('ashfocus.co 🌳', 40, 55)

    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
    ctx.font = '14px monospace'
    ctx.fillText(new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), w - 160, 55)

    // Divider
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(40, 75)
    ctx.lineTo(w - 40, 75)
    ctx.stroke()

    // Main Stat Big Text
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 54px sans-serif'
    ctx.fillText(`${hours} hrs`, 40, 145)

    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)'
    ctx.font = '16px sans-serif'
    ctx.fillText('Focused Today on ashfocus.co', 40, 175)

    // Stat Cards Row
    // Sessions Card
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)'
    ctx.beginPath()
    ctx.roundRect(40, 210, 160, 90, 12)
    ctx.fill()
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'
    ctx.stroke()

    ctx.fillStyle = accent
    ctx.font = 'bold 28px sans-serif'
    ctx.fillText(`${completedFocus}`, 60, 255)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)'
    ctx.font = '12px sans-serif'
    ctx.fillText('Sessions Done', 60, 280)

    // Streak Card
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)'
    ctx.beginPath()
    ctx.roundRect(220, 210, 160, 90, 12)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#ef4444'
    ctx.font = 'bold 28px sans-serif'
    ctx.fillText(`${streakDays} Days 🔥`, 240, 255)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)'
    ctx.font = '12px sans-serif'
    ctx.fillText('Daily Streak', 240, 280)

    // Goal Card
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)'
    ctx.beginPath()
    ctx.roundRect(400, 210, 160, 90, 12)
    ctx.fill()
    ctx.stroke()

    const goalPercent = Math.min(100, Math.round((todayMinutes / (dailyGoal * 60)) * 100))
    ctx.fillStyle = '#22c55e'
    ctx.font = 'bold 28px sans-serif'
    ctx.fillText(`${goalPercent}%`, 420, 255)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)'
    ctx.font = '12px sans-serif'
    ctx.fillText('Goal Achieved', 420, 280)

    // Footer Watermark
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)'
    ctx.font = '11px monospace'
    ctx.fillText('Built with ashfocus.co Virtual Workspace', 40, 335)
  }, [isOpen, todayMinutes, completedFocus, dailyGoal, accent])

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement('a')
    link.download = `ashfocus.co-stats-${new Date().toISOString().slice(0, 10)}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  const handleCopyText = () => {
    const text = `I focused for ${hours} hours today on ashfocus.co! 🌳🔥 (${completedFocus} sessions completed, ${streakDays}-day streak)`
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative z-10 w-full max-w-xl glass-card rounded-2xl border border-white/10 p-6 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Share2 className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-base text-zinc-100">Share Focus Achievements</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Canvas Preview Card */}
            <div className="relative rounded-xl overflow-hidden border border-white/15 shadow-xl mb-4 bg-zinc-950">
              <canvas ref={canvasRef} className="w-full h-auto max-h-[300px] object-contain" />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={handleDownload}
                className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-zinc-950 transition-all transform active:scale-95 shadow-lg"
                style={{ backgroundColor: accent }}
              >
                <Download className="w-4 h-4" /> Download Card PNG
              </button>

              <button
                onClick={handleCopyText}
                className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-zinc-200 bg-zinc-800 hover:bg-zinc-700 border border-white/10 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" /> Copied to Clipboard!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" /> Copy Social Status Text
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
