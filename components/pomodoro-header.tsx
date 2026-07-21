'use client'

import React, { useEffect, useState } from 'react'
import { Maximize2, Minimize2, Settings, Sparkles, Share2, EyeOff, Compass, Users, Bot, Globe, Swords, Crown, Trees, ShieldCheck, QrCode, User, Puzzle } from 'lucide-react'
import { EnvironmentSelector, type EnvironmentId } from '@/components/environment-selector'
import { LevelBadge } from '@/components/level-badge'
import { AshFocusLogo } from '@/components/ash-focus-logo'

interface PomodoroHeaderProps {
  accent: string
  completedFocus: number
  environment: EnvironmentId
  onSelectEnvironment: (env: EnvironmentId) => void
  onOpenSettings: () => void
  onOpenShare: () => void
  isZenMode: boolean
  onToggleZenMode: () => void
  level: number
  xp: number
  coins: number
  unlockedThemes: string[]
  onOpenShop: () => void
  onOpenQuests: () => void
  onOpenLeaderboard: () => void
  onOpenPersona: () => void
  onOpenRooms: () => void
  onOpenAISound: () => void
  onOpenGlobe: () => void
  onOpenBoss: () => void
  onOpenPro: () => void
  onOpenEarth: () => void
  onOpenProof: () => void
  onOpenQr: () => void
  onOpenAuth: () => void
  onOpenIntegrations: () => void
}

export function PomodoroHeader({
  accent,
  completedFocus,
  environment,
  onSelectEnvironment,
  onOpenSettings,
  onOpenShare,
  isZenMode,
  onToggleZenMode,
  level,
  xp,
  coins,
  unlockedThemes,
  onOpenShop,
  onOpenQuests,
  onOpenLeaderboard,
  onOpenPersona,
  onOpenRooms,
  onOpenAISound,
  onOpenGlobe,
  onOpenBoss,
  onOpenPro,
  onOpenEarth,
  onOpenProof,
  onOpenQr,
  onOpenAuth,
  onOpenIntegrations,
}: PomodoroHeaderProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    } else {
      document.documentElement.requestFullscreen().catch(() => {})
    }
  }

  if (isZenMode) return null

  return (
    <header className="flex flex-col w-full gap-2.5 py-2">
      {/* ROW 1: BRAND LOGO, XP LEVEL, & PRIMARY UTILITY CONTROLS */}
      <div className="flex flex-wrap items-center justify-between gap-3 w-full">
        {/* Brand & Gamification Level */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5">
            <AshFocusLogo size={34} accentColor={accent} animated={true} />
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <h1 className="font-bold text-base text-white tracking-tight">AshFocus</h1>
                <button
                  onClick={onOpenPro}
                  className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/40 transition-colors flex items-center gap-1"
                >
                  <Crown className="w-2.5 h-2.5" /> PRO
                </button>
              </div>
            </div>
          </div>

          <LevelBadge
            level={level}
            xp={xp}
            coins={coins}
            onOpenShop={onOpenShop}
            onOpenQuests={onOpenQuests}
            onOpenLeaderboard={onOpenLeaderboard}
          />
        </div>

        {/* Global Action Tools */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenAuth}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 text-xs font-bold text-amber-300 hover:bg-amber-500/30 transition-all shadow-sm"
            title="Google Login & Profile"
          >
            <User className="w-3.5 h-3.5" />
            <span>Login</span>
          </button>

          <button
            type="button"
            onClick={onOpenIntegrations}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/15 text-xs font-bold text-cyan-300 hover:bg-cyan-500/30 transition-all shadow-sm"
            title="Chrome, VS Code & PWA Integrations"
          >
            <Puzzle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Extensions</span>
          </button>

          <button
            type="button"
            onClick={onOpenShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-zinc-900/60 text-xs font-semibold text-zinc-200 hover:text-white hover:bg-white/10 transition-all shadow-sm"
          >
            <Share2 className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Share</span>
          </button>

          <button
            type="button"
            onClick={onToggleZenMode}
            title="Toggle Zen Mode"
            className="flex w-8 h-8 items-center justify-center rounded-full border border-white/10 bg-zinc-900/60 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <EyeOff className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Focus'}
            className="flex w-8 h-8 items-center justify-center rounded-full border border-white/10 bg-zinc-900/60 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            title="Settings"
            className="flex w-8 h-8 items-center justify-center rounded-full border border-white/10 bg-zinc-900/60 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ROW 2: ENVIRONMENT THEMES & FEATURE DOCK BUTTONS */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2.5 w-full">
        {/* Environment Theme Scroll Pill Dock */}
        <div className="max-w-full overflow-x-auto pb-1 lg:pb-0 no-scrollbar flex-1">
          <EnvironmentSelector
            currentEnv={environment}
            onSelectEnv={onSelectEnvironment}
            unlockedThemes={unlockedThemes}
            onOpenShop={onOpenShop}
          />
        </div>

        {/* AI & Metaverse Action Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 max-w-full overflow-x-auto pb-1 lg:pb-0">
          <button
            type="button"
            onClick={onOpenAISound}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/10 bg-zinc-900/60 text-xs font-semibold text-amber-300 hover:text-white hover:bg-amber-500/20 transition-all shadow-sm whitespace-nowrap"
            title="AI Mood Sound Generator"
          >
            <Bot className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Sound</span>
          </button>

          <button
            type="button"
            onClick={onOpenGlobe}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/10 bg-zinc-900/60 text-xs font-semibold text-cyan-300 hover:text-white hover:bg-cyan-500/20 transition-all shadow-sm whitespace-nowrap"
            title="Planetary Attention Globe"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <span>Globe</span>
          </button>

          <button
            type="button"
            onClick={onOpenBoss}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/10 bg-zinc-900/60 text-xs font-semibold text-red-300 hover:text-white hover:bg-red-500/20 transition-all shadow-sm whitespace-nowrap"
            title="World Boss Raid"
          >
            <Swords className="w-3.5 h-3.5 text-red-400" />
            <span>Boss</span>
          </button>

          <button
            type="button"
            onClick={onOpenEarth}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/10 bg-zinc-900/60 text-xs font-semibold text-emerald-300 hover:text-white hover:bg-emerald-500/20 transition-all shadow-sm whitespace-nowrap"
            title="Real Earth Tree Campaign"
          >
            <Trees className="w-3.5 h-3.5 text-emerald-400" />
            <span>Earth</span>
          </button>

          <button
            type="button"
            onClick={onOpenProof}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/10 bg-zinc-900/60 text-xs font-semibold text-purple-300 hover:text-white hover:bg-purple-500/20 transition-all shadow-sm whitespace-nowrap"
            title="Verified Proof of Productivity Profile"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
            <span>PoP</span>
          </button>

          <button
            type="button"
            onClick={onOpenQr}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/10 bg-zinc-900/60 text-xs font-semibold text-cyan-300 hover:text-white hover:bg-cyan-500/20 transition-all shadow-sm whitespace-nowrap"
            title="Lofi Pods QR Sync"
          >
            <QrCode className="w-3.5 h-3.5 text-cyan-400" />
            <span>Pod Sync</span>
          </button>

          <button
            type="button"
            onClick={onOpenPersona}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/10 bg-zinc-900/60 text-xs font-semibold text-purple-300 hover:text-white hover:bg-purple-500/20 transition-all shadow-sm whitespace-nowrap"
            title="Focus Persona Quiz"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Persona</span>
          </button>

          <button
            type="button"
            onClick={onOpenRooms}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/10 bg-zinc-900/60 text-xs font-semibold text-emerald-300 hover:text-white hover:bg-emerald-500/20 transition-all shadow-sm whitespace-nowrap"
            title="Virtual Focus Rooms"
          >
            <Users className="w-3.5 h-3.5" />
            <span>Rooms</span>
          </button>
        </div>
      </div>
    </header>
  )
}
