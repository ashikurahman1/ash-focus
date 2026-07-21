'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Plus, Trash2, X, Check, ShieldAlert } from 'lucide-react'

interface DistractionItem {
  id: string
  text: string
  timestamp: string
}

interface DistractionLoggerWidgetProps {
  isOpen: boolean
  onClose: () => void
  accent?: string
}

export function DistractionLoggerWidget({
  isOpen,
  onClose,
  accent = '#f59e0b',
}: DistractionLoggerWidgetProps) {
  const [items, setItems] = useState<DistractionItem[]>([])
  const [inputText, setInputText] = useState('')

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ashfocus.co_distractions')
      if (saved) setItems(JSON.parse(saved))
    } catch {
      /* noop */
    }
  }, [])

  const saveItems = (updated: DistractionItem[]) => {
    setItems(updated)
    try {
      localStorage.setItem('ashfocus.co_distractions', JSON.stringify(updated))
    } catch {
      /* noop */
    }
  }

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputText.trim()) return

    const newItem: DistractionItem = {
      id: Date.now().toString(),
      text: inputText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    saveItems([newItem, ...items])
    setInputText('')
  }

  const handleDelete = (id: string) => {
    saveItems(items.filter((i) => i.id !== id))
  }

  const handleClearAll = () => {
    if (confirm('Clear all logged distractions?')) {
      saveItems([])
    }
  }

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
            className="fixed z-50 bottom-24 right-4 sm:right-40 w-[92vw] sm:w-[380px] rounded-2xl glass-card border border-white/10 p-5 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-400" />
                <div>
                  <h3 className="font-semibold text-sm text-zinc-100">Distraction Logger</h3>
                  <p className="text-[10px] text-zinc-400">Park random urges here & protect your flow</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {items.length > 0 && (
                  <button
                    onClick={handleClearAll}
                    title="Clear All"
                    className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleAdd} className="flex items-center gap-2 mb-3">
              <input
                type="text"
                placeholder="What random urge just popped in your head?"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-zinc-900/80 border border-white/10 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-purple-500/60"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-zinc-950 font-semibold text-xs transition-transform active:scale-95 shadow-md flex-shrink-0"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
              </button>
            </form>

            {/* Items List */}
            <div className="space-y-2 max-h-[240px] overflow-y-auto pr-1">
              {items.length === 0 ? (
                <p className="text-center text-xs text-zinc-500 py-6">
                  Brain is clear! If an intrusive thought strikes, log it here to stay focused. 🧠✨
                </p>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900/60 border border-white/5 group hover:border-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-1.5 py-0.5 rounded">
                        {item.timestamp}
                      </span>
                      <span className="text-xs text-zinc-300 truncate font-medium">{item.text}</span>
                    </div>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1 text-zinc-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
