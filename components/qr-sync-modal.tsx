'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { QrCode, Wifi, X, Sparkles, Check } from 'lucide-react'

interface QrSyncModalProps {
  isOpen: boolean
  onClose: () => void
}

export function QrSyncModal({ isOpen, onClose }: QrSyncModalProps) {
  const [isSynced, setIsSynced] = useState(false)

  const handleConnectPod = () => {
    setIsSynced(true)
    setTimeout(() => {
      onClose()
      setIsSynced(false)
    }, 2000)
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
            className="relative z-10 w-full max-w-sm glass-card rounded-2xl border border-cyan-500/40 p-6 shadow-2xl overflow-hidden text-center"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-cyan-400" />
                <h3 className="font-semibold text-sm text-zinc-100">ashfocus.co Lofi Pods Sync</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Simulated QR Code Box */}
            <div className="p-4 rounded-2xl bg-white p-6 shadow-2xl mx-auto w-48 h-48 flex items-center justify-center border-4 border-cyan-500/40 mb-4">
              <QrCode className="w-36 h-36 text-zinc-950" />
            </div>

            {isSynced ? (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-bold mb-4 flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" /> Synced with ashfocus.co Pod #12!
              </motion.div>
            ) : (
              <p className="text-xs text-zinc-300 mb-4">
                Scan this QR code inside any ashfocus.co Lofi Pod or Cafe Workspace to auto-sync ambient lights & audio!
              </p>
            )}

            <button
              onClick={handleConnectPod}
              disabled={isSynced}
              className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Wifi className="w-4 h-4" /> {isSynced ? 'Connecting...' : 'Connect to Nearest Focus Pod'}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
