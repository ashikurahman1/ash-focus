'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, Globe, Medal, User, X, Flame, Shield, Swords } from 'lucide-react'

interface LeaderboardModalProps {
  isOpen: boolean
  onClose: () => void
  userLevel: number
  userHours: number
}

interface LeaderboardUser {
  rank: number
  name: string
  avatar: string
  hours: number
  level: number
  badge: string
}

interface GuildTeam {
  rank: number
  name: string
  icon: string
  totalHours: number
  members: number
}

const TOP_USERS: LeaderboardUser[] = [
  { rank: 1, name: 'Alex M. (USA)', avatar: '🐉', hours: 7.8, level: 18, badge: '🥇 Gold Archmage' },
  { rank: 2, name: 'Yuki T. (Japan)', avatar: '🦊', hours: 6.5, level: 15, badge: '🥈 Silver Master' },
  { rank: 3, name: 'Lars K. (Germany)', avatar: '🐺', hours: 5.9, level: 12, badge: '🥉 Bronze Knight' },
  { rank: 4, name: 'Samiul R. (Bangladesh)', avatar: '🐯', hours: 5.2, level: 10, badge: 'Focus Knight' },
  { rank: 5, name: 'Elena R. (Spain)', avatar: '🦅', hours: 4.8, level: 9, badge: 'Focus Explorer' },
]

const GUILD_TEAMS: GuildTeam[] = [
  { rank: 1, name: 'Code Ninjas 🥷', icon: '⚡', totalHours: 1420, members: 340 },
  { rank: 2, name: 'AI Engineers 🤖', icon: '🧠', totalHours: 1280, members: 290 },
  { rank: 3, name: 'UI/UX Alchemists 🎨', icon: '✨', totalHours: 1105, members: 210 },
  { rank: 4, name: 'Night Owls 🦉', icon: '🌙', totalHours: 980, members: 185 },
]

export function LeaderboardModal({
  isOpen,
  onClose,
  userLevel,
  userHours,
}: LeaderboardModalProps) {
  const [tab, setTab] = useState<'individual' | 'guilds'>('individual')
  const communityGoalHours = 5000
  const communityCurrentHours = 3840
  const communityPercent = Math.round((communityCurrentHours / communityGoalHours) * 100)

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
            className="relative z-10 w-full max-w-md glass-card rounded-2xl border border-white/10 p-6 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-3">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-base text-zinc-100">ashfocus.co Leaderboard</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mode Tabs */}
            <div className="flex items-center gap-2 mb-3">
              <button
                onClick={() => setTab('individual')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all border ${tab === 'individual'
                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 shadow-sm'
                    : 'bg-zinc-900/60 border-white/5 text-zinc-400 hover:text-white'
                  }`}
              >
                🏆 Individual Champions
              </button>
              <button
                onClick={() => setTab('guilds')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all border ${tab === 'guilds'
                    ? 'bg-purple-500/20 border-purple-500/40 text-purple-300 shadow-sm'
                    : 'bg-zinc-900/60 border-white/5 text-zinc-400 hover:text-white'
                  }`}
              >
                🛡️ Guild Team Battles
              </button>
            </div>

            {/* Community Goal Counter */}
            <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-950/60 to-purple-950/60 border border-indigo-500/30 mb-3">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
                  <span className="font-bold text-[11px] text-white">Worldwide Focus Pool Goal</span>
                </div>
                <span className="text-xs font-mono text-cyan-300">{communityPercent}%</span>
              </div>

              <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden mb-1.5 border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full transition-all duration-500"
                  style={{ width: `${communityPercent}%` }}
                />
              </div>

              <p className="text-[10px] text-zinc-300 text-center">
                <strong className="text-white">{communityCurrentHours.toLocaleString()}</strong> / {communityGoalHours.toLocaleString()} hours focused worldwide today! 🌍
              </p>
            </div>

            {/* Top Rankings Table */}
            {tab === 'individual' ? (
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 mb-3">
                {TOP_USERS.map((user) => (
                  <div
                    key={user.rank}
                    className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${user.rank === 1
                        ? 'bg-amber-500/10 border-amber-500/30'
                        : user.rank === 2
                          ? 'bg-slate-400/10 border-slate-400/30'
                          : user.rank === 3
                            ? 'bg-amber-800/10 border-amber-800/30'
                            : 'bg-zinc-900/60 border-white/5'
                      }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono font-bold text-xs text-zinc-400 w-4">{user.rank}</span>
                      <span className="text-base">{user.avatar}</span>
                      <div>
                        <h4 className="font-semibold text-xs text-white">{user.name}</h4>
                        <p className="text-[10px] text-zinc-400">Lvl {user.level} • {user.badge}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-mono font-bold text-xs text-amber-300">{user.hours} hrs</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 mb-3">
                {GUILD_TEAMS.map((guild) => (
                  <div
                    key={guild.rank}
                    className="flex items-center justify-between p-2.5 rounded-xl border border-purple-500/30 bg-purple-950/20"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono font-bold text-xs text-purple-300">#{guild.rank}</span>
                      <span className="text-base">{guild.icon}</span>
                      <div>
                        <h4 className="font-semibold text-xs text-white">{guild.name}</h4>
                        <p className="text-[10px] text-zinc-400">{guild.members} Focusers Active</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-mono font-bold text-xs text-purple-300">{guild.totalHours} hrs</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* User Personal Rank Bar */}
            <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="text-base">👤</span>
                <div>
                  <span className="font-bold text-white">Your Rank: #12</span>
                  <p className="text-[10px] text-amber-200">Lvl {userLevel} Focus Explorer</p>
                </div>
              </div>
              <span className="font-mono font-bold text-amber-300">{userHours.toFixed(1)} hrs today</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
