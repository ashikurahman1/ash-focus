'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckSquare, Square, Plus, Trash2, X, ListCheck, Sparkles } from 'lucide-react'

export interface TodoItem {
  id: string
  text: string
  completed: boolean
  priority: 'low' | 'normal' | 'high'
  createdAt: number
}

interface TodoWidgetProps {
  isOpen: boolean
  onClose: () => void
  accent?: string
}

export function TodoWidget({ isOpen, onClose, accent = '#f59e0b' }: TodoWidgetProps) {
  const [todos, setTodos] = useState<TodoItem[]>([])
  const [inputText, setInputText] = useState('')
  const [priority, setPriority] = useState<'low' | 'normal' | 'high'>('normal')
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ashfocus.co_todos')
      if (saved) setTodos(JSON.parse(saved))
    } catch {
      /* noop */
    }
  }, [])

  // Save to localStorage
  const saveTodos = (items: TodoItem[]) => {
    setTodos(items)
    try {
      localStorage.setItem('ashfocus.co_todos', JSON.stringify(items))
    } catch {
      /* noop */
    }
  }

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputText.trim()) return

    const newItem: TodoItem = {
      id: Date.now().toString(),
      text: inputText.trim(),
      completed: false,
      priority,
      createdAt: Date.now(),
    }
    saveTodos([newItem, ...todos])
    setInputText('')
  }

  const toggleTodo = (id: string) => {
    const updated = todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    saveTodos(updated)
  }

  const deleteTodo = (id: string) => {
    saveTodos(todos.filter((t) => t.id !== id))
  }

  const filteredTodos = todos.filter((t) => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const completedCount = todos.filter((t) => t.completed).length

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
            className="fixed z-50 bottom-24 right-4 sm:right-16 w-[92vw] sm:w-[380px] rounded-2xl glass-card border border-white/10 p-5 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <ListCheck className="w-5 h-5" style={{ color: accent }} />
                <h3 className="font-semibold text-sm text-zinc-100">Task Checklist</h3>
                {todos.length > 0 && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-zinc-300">
                    {completedCount}/{todos.length}
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Input Form */}
            <form onSubmit={addTodo} className="space-y-2 mb-4">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="What are you focusing on?"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900/80 border border-white/10 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500/60"
                />
                <button
                  type="submit"
                  className="p-2 rounded-xl text-zinc-950 font-semibold text-xs transition-transform active:scale-95 shadow-md flex-shrink-0"
                  style={{ backgroundColor: accent }}
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                </button>
              </div>

              {/* Priority Selectors */}
              <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                <span>Priority:</span>
                {(['low', 'normal', 'high'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`px-2 py-0.5 rounded-full capitalize border transition-colors ${priority === p
                        ? p === 'high'
                          ? 'border-red-500 text-red-400 bg-red-500/10'
                          : p === 'normal'
                            ? 'border-amber-500 text-amber-400 bg-amber-500/10'
                            : 'border-blue-500 text-blue-400 bg-blue-500/10'
                        : 'border-zinc-800 text-zinc-500'
                      }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </form>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 border-b border-white/5 pb-2 mb-3 text-xs text-zinc-400">
              {(['all', 'active', 'completed'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-2.5 py-1 rounded-lg capitalize transition-colors ${filter === f ? 'bg-white/10 text-white font-medium' : 'hover:text-zinc-200'
                    }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Todo List Items */}
            <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
              {filteredTodos.length === 0 ? (
                <p className="text-center text-xs text-zinc-500 py-6">No tasks found. Time to add your focus goals! ✨</p>
              ) : (
                filteredTodos.map((t) => (
                  <motion.div
                    key={t.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900/60 border border-white/5 group hover:border-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 pr-2">
                      <button
                        onClick={() => toggleTodo(t.id)}
                        className="text-zinc-400 hover:text-white transition-colors"
                      >
                        {t.completed ? (
                          <CheckSquare className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Square className="w-4 h-4" />
                        )}
                      </button>
                      <span
                        className={`text-xs truncate transition-all ${t.completed ? 'line-through text-zinc-500' : 'text-zinc-200 font-medium'
                          }`}
                      >
                        {t.text}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span
                        className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${t.priority === 'high'
                            ? 'text-red-400 bg-red-500/10 border border-red-500/20'
                            : t.priority === 'normal'
                              ? 'text-amber-400 bg-amber-500/10 border border-amber-500/20'
                              : 'text-blue-400 bg-blue-500/10 border border-blue-500/20'
                          }`}
                      >
                        {t.priority}
                      </span>
                      <button
                        onClick={() => deleteTodo(t.id)}
                        className="p-1 text-zinc-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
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
