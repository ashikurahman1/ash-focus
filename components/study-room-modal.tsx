'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, Copy, Check, Plus, X, Globe } from 'lucide-react'

interface StudyRoomModalProps {
  isOpen: boolean
  onClose: () => void
  userName?: string
}

interface RoomMember {
  id: string
  name: string
  avatar: string
  status: 'Focusing' | 'Break' | 'Idle'
  minutesToday: number
}

export function StudyRoomModal({ isOpen, onClose, userName = 'You' }: StudyRoomModalProps) {
  const [roomCode, setRoomCode] = useState<string | null>(null)
  const [inputCode, setInputCode] = useState('')
  const [copied, setCopied] = useState(false)

  const [members, setMembers] = useState<RoomMember[]>([
    { id: '1', name: userName, avatar: '🐕', status: 'Focusing', minutesToday: 75 },
    { id: '2', name: 'Ashik (Dev)', avatar: '🐱', status: 'Focusing', minutesToday: 120 },
    { id: '3', name: 'Sarah (Designer)', avatar: '🦊', status: 'Break', minutesToday: 45 },
  ])

  // Sync Room state from URL Hash or localStorage or BroadcastChannel across tabs
  useEffect(() => {
    if (typeof window === 'undefined') return

    // Parse URL hash or search params (e.g. #room=FOCUS-902 or ?room=FOCUS-902)
    const checkUrl = () => {
      const hash = window.location.hash
      const params = new URLSearchParams(window.location.search)
      let foundCode = ''

      if (hash.includes('room=')) {
        foundCode = hash.split('room=')[1]?.split('&')[0] || ''
      } else if (params.has('room')) {
        foundCode = params.get('room') || ''
      }

      if (!foundCode) {
        foundCode = localStorage.getItem('ashfocus.co_active_room') || ''
      }

      if (foundCode) {
        setRoomCode(foundCode.toUpperCase())
      }
    }

    checkUrl()

    // Listen for storage events across browser tabs
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'ashfocus.co_active_room') {
        if (e.newValue) {
          setRoomCode(e.newValue.toUpperCase())
        } else {
          setRoomCode(null)
        }
      }
    }
    window.addEventListener('storage', handleStorage)

    // BroadcastChannel sync across tabs
    let bc: BroadcastChannel | null = null
    try {
      bc = new BroadcastChannel('ashfocus.co_study_rooms')
      bc.onmessage = (msg) => {
        if (msg.data?.type === 'ROOM_CHANGE') {
          setRoomCode(msg.data.code ? msg.data.code.toUpperCase() : null)
        }
      }
    } catch {
      /* noop */
    }

    return () => {
      window.removeEventListener('storage', handleStorage)
      if (bc) bc.close()
    }
  }, [])

  const broadcastRoomChange = (code: string | null) => {
    if (typeof window === 'undefined') return
    if (code) {
      localStorage.setItem('ashfocus.co_active_room', code)
      window.location.hash = `room=${code}`
    } else {
      localStorage.removeItem('ashfocus.co_active_room')
      if (window.location.hash.includes('room=')) {
        window.history.replaceState(null, '', window.location.pathname)
      }
    }

    try {
      const bc = new BroadcastChannel('ashfocus.co_study_rooms')
      bc.postMessage({ type: 'ROOM_CHANGE', code })
      bc.close()
    } catch {
      /* noop */
    }
  }

  const handleCreateRoom = () => {
    const newCode = `FOCUS-${Math.floor(100 + Math.random() * 900)}`
    setRoomCode(newCode)
    broadcastRoomChange(newCode)
  }

  const handleJoinRoom = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputCode.trim()) return
    const code = inputCode.trim().toUpperCase()
    setRoomCode(code)
    broadcastRoomChange(code)
    setInputCode('')
  }

  const handleLeaveRoom = () => {
    setRoomCode(null)
    broadcastRoomChange(null)
  }

  const handleCopyLink = () => {
    if (!roomCode || typeof window === 'undefined') return
    const roomUrl = `${window.location.origin}${window.location.pathname}#room=${roomCode}`
    navigator.clipboard.writeText(roomUrl)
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
                <Users className="w-5 h-5 text-emerald-400" />
                <h3 className="font-semibold text-sm text-zinc-100">Virtual Study Room (Multiplayer)</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!roomCode ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-zinc-900/80 border border-white/10 text-center">
                  <Globe className="w-8 h-8 text-emerald-400 mx-auto mb-2 animate-pulse" />
                  <h4 className="font-bold text-sm text-white mb-1">Focus Together with Friends</h4>
                  <p className="text-xs text-zinc-400 mb-3">
                    Create a virtual study room, copy the link for your friends, and stay accountable across tabs!
                  </p>
                  <button
                    onClick={handleCreateRoom}
                    className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs transition-transform active:scale-95 shadow-md flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" /> Create New Focus Room
                  </button>
                </div>

                <form onSubmit={handleJoinRoom} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Enter Room Code (e.g. FOCUS-902)"
                    value={inputCode}
                    onChange={(e) => setInputCode(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900/80 border border-white/10 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-500/60 uppercase"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs transition-colors flex-shrink-0"
                  >
                    Join
                  </button>
                </form>
              </div>
            ) : (
              <div>
                {/* Room Link Bar */}
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[10px] text-zinc-400 font-mono">ROOM CODE</span>
                    <h4 className="font-mono font-bold text-sm text-emerald-400">{roomCode}</h4>
                  </div>

                  <button
                    onClick={handleCopyLink}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 text-zinc-950 font-bold text-xs hover:bg-emerald-400 transition-colors shadow-sm"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied Room Link!' : 'Copy Room Link'}</span>
                  </button>
                </div>

                {/* Active Members List */}
                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 mb-4">
                  {members.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900/60 border border-white/5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">{m.avatar}</span>
                        <div>
                          <h5 className="font-semibold text-xs text-white">{m.name}</h5>
                          <span className="text-[10px] text-zinc-400">{m.minutesToday} mins today</span>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${m.status === 'Focusing'
                            ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10'
                            : 'border-amber-500/40 text-amber-400 bg-amber-500/10'
                          }`}
                      >
                        {m.status}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleLeaveRoom}
                  className="w-full py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white font-medium text-xs border border-white/5 transition-colors"
                >
                  Leave Room
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
