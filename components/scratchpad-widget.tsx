'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { StickyNote, X, Copy, Check, Trash2, FileText } from 'lucide-react'

interface ScratchpadWidgetProps {
  isOpen: boolean
  onClose: () => void
  accent?: string
}

export function ScratchpadWidget({ isOpen, onClose, accent = '#f59e0b' }: ScratchpadWidgetProps) {
  const [content, setContent] = useState('')
  const [copied, setCopied] = useState(false)

  // Load notes from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ashfocus.co_notes')
      if (saved) setContent(saved)
    } catch {
      /* noop */
    }
  }, [])

  // Auto-save notes
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value
    setContent(text)
    try {
      localStorage.setItem('ashfocus.co_notes', text)
    } catch {
      /* noop */
    }
  }

  const handleCopy = () => {
    if (!content) return
    navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleClear = () => {
    if (confirm('Clear all scratchpad notes?')) {
      setContent('')
      localStorage.removeItem('ashfocus.co_notes')
    }
  }

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0
  const charCount = content.length

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed z-50 bottom-24 right-4 sm:right-24 w-[92vw] sm:w-[400px] rounded-2xl glass-card border border-white/10 p-5 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
              <div className="flex items-center gap-2">
                <StickyNote className="w-5 h-5" style={{ color: accent }} />
                <h3 className="font-semibold text-sm text-zinc-100">Quick Scratchpad</h3>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleCopy}
                  title="Copy Notes"
                  className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
                <button
                  onClick={handleClear}
                  title="Clear Notes"
                  className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Textarea */}
            <textarea
              value={content}
              onChange={handleChange}
              placeholder="Jot down quick ideas, key takeaways, or code snippets during your session..."
              className="w-full h-56 p-3 rounded-xl bg-zinc-950/70 border border-white/10 text-xs font-mono text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500/60 resize-none leading-relaxed"
            />

            {/* Footer Stats */}
            <div className="flex items-center justify-between mt-3 text-[10px] font-mono text-zinc-500">
              <div className="flex items-center gap-2">
                <span>{wordCount} words</span>
                <span>•</span>
                <span>{charCount} chars</span>
              </div>
              <span className="text-emerald-500/80 font-medium">Auto-saved to browser</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
