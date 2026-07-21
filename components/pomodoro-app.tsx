'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sliders,
  ListCheck,
  StickyNote,
  Eye,
  Share2,
  Settings,
  Sparkles,
  Volume2,
  Gift,
  ShieldAlert,
  Compass,
  Users,
  Brain,
  Bot,
  Globe,
  Swords,
  Crown,
  Trees,
  ShieldCheck,
  QrCode,
  User,
  Puzzle,
} from 'lucide-react'

import { BackgroundAnimation } from '@/components/background-animation'
import { Controls } from '@/components/controls'
import { DailyProgress } from '@/components/daily-progress'
import { PomodoroHeader } from '@/components/pomodoro-header'
import { SessionTabs } from '@/components/session-tabs'
import { SettingsModal } from '@/components/settings-modal'
import { TaskInput } from '@/components/task-input'
import { TimerDisplay } from '@/components/timer-display'
import { AdSlot } from '@/components/ad-slot'
import { SoundMixerDrawer } from '@/components/sound-mixer-drawer'
import { TodoWidget } from '@/components/todo-widget'
import { ScratchpadWidget } from '@/components/scratchpad-widget'
import { ShareStatsModal } from '@/components/share-stats-modal'
import { MediaPlayerWidget } from '@/components/media-player-widget'
import { ShopModal } from '@/components/shop-modal'
import { QuestsModal } from '@/components/quests-modal'
import { LeaderboardModal } from '@/components/leaderboard-modal'
import { MysteryChestModal } from '@/components/mystery-chest-modal'
import { StrictWarningModal, EyeRestModal } from '@/components/strict-warning-modal'
import { PersonaQuizModal } from '@/components/persona-quiz-modal'
import { StudyRoomModal } from '@/components/study-room-modal'
import { DistractionLoggerWidget } from '@/components/distraction-logger-widget'
import { AISoundGeneratorModal } from '@/components/ai-sound-generator-modal'
import { PlanetaryGlobeModal } from '@/components/planetary-globe-modal'
import { WorldBossModal } from '@/components/world-boss-modal'
import { ProUpgradeModal } from '@/components/pro-upgrade-modal'
import { AICopilotToast } from '@/components/ai-copilot-toast'
import { TreeCampaignModal } from '@/components/tree-campaign-modal'
import { ProofOfWorkModal } from '@/components/proof-of-work-modal'
import { QrSyncModal } from '@/components/qr-sync-modal'
import { AuthModal } from '@/components/auth-modal'
import { IntegrationsModal } from '@/components/integrations-modal'
import { LegalModal, type LegalTab } from '@/components/legal-modal'
import { ProductivityBlogModal } from '@/components/productivity-blog-modal'
import { ENVIRONMENTS, type EnvironmentId } from '@/components/environment-selector'

import { usePomodoro } from '@/hooks/use-pomodoro'
import { playChime } from '@/lib/ambient-audio'
import { soundMixer, DEFAULT_TRACKS } from '@/lib/sound-mixer'
import { gamification, DEFAULT_QUESTS, type GamificationState, type PetType } from '@/lib/gamification'
import { SESSION_META, type SessionType } from '@/lib/pomodoro'

const ACCENT = 'var(--session-accent)'

export function PomodoroApp() {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [soundMixerOpen, setSoundMixerOpen] = useState(false)
  const [todoOpen, setTodoOpen] = useState(false)
  const [scratchpadOpen, setScratchpadOpen] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [mediaPlayerOpen, setMediaPlayerOpen] = useState(false)
  const [shopOpen, setShopOpen] = useState(false)
  const [questsOpen, setQuestsOpen] = useState(false)
  const [leaderboardOpen, setLeaderboardOpen] = useState(false)
  const [chestOpen, setChestOpen] = useState(false)
  const [personaOpen, setPersonaOpen] = useState(false)
  const [roomsOpen, setRoomsOpen] = useState(false)
  const [eyeRestOpen, setEyeRestOpen] = useState(false)
  const [distractionLoggerOpen, setDistractionLoggerOpen] = useState(false)

  const [aiSoundOpen, setAiSoundOpen] = useState(false)
  const [globeOpen, setGlobeOpen] = useState(false)
  const [bossOpen, setBossOpen] = useState(false)
  const [proOpen, setProOpen] = useState(false)

  const [earthOpen, setEarthOpen] = useState(false)
  const [proofOpen, setProofOpen] = useState(false)
  const [qrOpen, setQrOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [integrationsOpen, setIntegrationsOpen] = useState(false)
  const [blogOpen, setBlogOpen] = useState(false)
  const [legalOpen, setLegalOpen] = useState(false)
  const [legalTab, setLegalTab] = useState<LegalTab>('privacy')
  const [copilotMsg, setCopilotMsg] = useState<string | null>(null)

  const [comboStreak, setComboStreak] = useState(1)
  const [isHardcore, setIsHardcore] = useState(false)
  const [strictWarningOpen, setStrictWarningOpen] = useState(false)
  const [strictCountdown, setStrictCountdown] = useState(3)

  const [isZenMode, setIsZenMode] = useState(false)
  const [environment, setEnvironment] = useState<EnvironmentId>('cyberpunk-rain')

  const [gameState, setGameState] = useState<GamificationState>({
    coins: 50,
    xp: 0,
    level: 1,
    petEnergy: 80,
    petType: 'shiba',
    unlockedThemes: ['cyberpunk-rain', 'pixel-cafe', 'space-nebula', 'forest-cabin'],
    completedSessions: 0,
    focusedMinutesToday: 0,
    quests: DEFAULT_QUESTS,
  })

  const refreshGameState = useCallback(() => {
    setGameState(gamification.getState())
  }, [])

  // Sync state on client mount to prevent SSR hydration mismatch
  useEffect(() => {
    refreshGameState()
  }, [refreshGameState])

  const notifyRef = useRef(false)

  const pomo = usePomodoro(
    useCallback((next: SessionType) => {
      playChime()

      // Award Gamification Coins & XP on completion
      if (next !== 'focus') {
        const { completedSessions } = gamification.getState()
        gamification.completeSession(25)
        refreshGameState()

        setComboStreak((prev) => prev + 1)
        setCopilotMsg("Awesome focus sprint! How did it go? Did you finish your task? 🌟")

        // Every 4 completed sessions, trigger Mystery Chest!
        if ((completedSessions + 1) % 4 === 0) {
          setChestOpen(true)
        }
      } else {
        setCopilotMsg("Hey hero! Let's crush this 25-minute focus sprint today! 🚀")
      }

      if (
        notifyRef.current &&
        typeof Notification !== 'undefined' &&
        Notification.permission === 'granted'
      ) {
        const meta = SESSION_META[next]
        const body =
          next === 'focus'
            ? 'Break over — time to focus.'
            : `Focus complete — enjoy your ${meta.label.toLowerCase()}.`
        try {
          new Notification(`${meta.label} started`, { body, silent: true })
        } catch {
          /* noop */
        }
      }
    }, [refreshGameState]),
  )

  notifyRef.current = pomo.settings.notifications

  // Detect room URL hash or param on mount to auto open rooms modal
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.location.hash.includes('room=') || window.location.search.includes('room=')) {
      setRoomsOpen(true)
    }
  }, [])

  // Hardcore Mode Tab-Switching visibility detector
  useEffect(() => {
    if (!isHardcore || !pomo.isRunning) return

    let timer: NodeJS.Timeout
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setStrictWarningOpen(true)
        setStrictCountdown(3)

        timer = setInterval(() => {
          setStrictCountdown((prev) => {
            if (prev <= 1) {
              clearInterval(timer)
              pomo.reset()
              setStrictWarningOpen(false)
              setCopilotMsg('Strict Tab Lock triggered! Session reset because you left the tab. ⚠️')
              return 0
            }
            return prev - 1
          })
        }, 1000)
      } else {
        clearInterval(timer)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      clearInterval(timer)
    }
  }, [isHardcore, pomo])

  // Auto start / stop ambient soundscapes with the timer
  const wasRunning = useRef(false)
  useEffect(() => {
    if (pomo.isRunning && !wasRunning.current) {
      soundMixer.resumeContext()
      setCopilotMsg("Hey hero! Let's crush this 25-minute focus sprint today! 🚀")
      if (pomo.settings.audioAutoplay && !soundMixer.isPlaying()) {
        soundMixer.startAll(DEFAULT_TRACKS)
      }
    } else if (!pomo.isRunning && wasRunning.current) {
      if (pomo.settings.audioAutoplay && soundMixer.isPlaying()) {
        soundMixer.stopAll()
      }
    }
    wasRunning.current = pomo.isRunning
  }, [pomo.isRunning, pomo.settings.audioAutoplay])

  // Resume Web Audio context on first user click
  useEffect(() => {
    const unlockAudio = () => {
      soundMixer.resumeContext()
      window.removeEventListener('click', unlockAudio)
    }
    window.addEventListener('click', unlockAudio)
    return () => window.removeEventListener('click', unlockAudio)
  }, [])

  // Keyboard shortcuts: Space = start/pause, R = reset, S = skip, Z = Zen mode
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      soundMixer.resumeContext()
      const target = e.target as HTMLElement | null
      const typing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      if (typing || settingsOpen) return

      if (e.code === 'Space') {
        e.preventDefault()
        pomo.toggle()
      } else if (e.key.toLowerCase() === 'r') {
        pomo.reset()
      } else if (e.key.toLowerCase() === 's') {
        pomo.skip()
      } else if (e.key.toLowerCase() === 'z') {
        setIsZenMode((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pomo, settingsOpen])

  // Get active environment accent color fallback
  const activeEnv = ENVIRONMENTS.find((e) => e.id === environment)
  const sessionToken = activeEnv?.accentColor || SESSION_META[pomo.sessionType].token
  const rootStyle = { '--session-accent': sessionToken } as CSSProperties

  const handleSelectPet = (type: PetType) => {
    gamification.setPetType(type)
    refreshGameState()
  }

  const handleClaimEyeRest = () => {
    const state = gamification.getState()
    state.coins += 30
    localStorage.setItem('ashfocus.co_gamification_v2', JSON.stringify(state))
    refreshGameState()
  }

  return (
    <div
      style={rootStyle}
      className="relative flex min-h-svh flex-col text-foreground transition-colors duration-700 selection:bg-amber-500 selection:text-black"
    >
      {/* Dynamic Ambient Background Canvas */}
      <BackgroundAnimation accent={sessionToken} environment={environment} />

      <div className="relative z-10 flex flex-1 flex-col justify-between">
        {/* Workspace Top Header */}
        <div className="mx-auto w-full max-w-6xl px-4 pt-3 sm:px-6">
          <PomodoroHeader
            accent={sessionToken}
            completedFocus={pomo.completedFocus}
            environment={environment}
            onSelectEnvironment={setEnvironment}
            onOpenSettings={() => setSettingsOpen(true)}
            onOpenShare={() => setShareOpen(true)}
            isZenMode={isZenMode}
            onToggleZenMode={() => setIsZenMode((prev) => !prev)}
            level={gameState.level}
            xp={gameState.xp}
            coins={gameState.coins}
            unlockedThemes={gameState.unlockedThemes}
            onOpenShop={() => setShopOpen(true)}
            onOpenQuests={() => setQuestsOpen(true)}
            onOpenLeaderboard={() => setLeaderboardOpen(true)}
            onOpenPersona={() => setPersonaOpen(true)}
            onOpenRooms={() => setRoomsOpen(true)}
            onOpenAISound={() => setAiSoundOpen(true)}
            onOpenGlobe={() => setGlobeOpen(true)}
            onOpenBoss={() => setBossOpen(true)}
            onOpenPro={() => setProOpen(false)}
            onOpenEarth={() => setEarthOpen(true)}
            onOpenProof={() => setProofOpen(true)}
            onOpenQr={() => setQrOpen(true)}
            onOpenAuth={() => setAuthOpen(true)}
            onOpenIntegrations={() => setIntegrationsOpen(true)}
          />
        </div>


        {/* High-Revenue AdSense Banner Slot (Below Timer Controls) */}
        {/* {!isZenMode && <AdSlot position="top" />} */}


        {/* Workspace Center Content */}
        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-5 px-4 py-4 sm:px-6">
          {!isZenMode && (
            <SessionTabs active={pomo.sessionType} accent={sessionToken} onSelect={pomo.jumpTo} />
          )}

          {/* Center Timer Display with 3D Pet Companion */}
          <TimerDisplay
            sessionType={pomo.sessionType}
            remaining={pomo.remaining}
            progress={pomo.progress}
            isRunning={pomo.isRunning}
            cycleIndex={pomo.cycleIndex}
            longBreakInterval={pomo.settings.longBreakInterval}
            task={pomo.sessionType === 'focus' ? pomo.task : ''}
            accent={sessionToken}
            petEnergy={gameState.petEnergy}
            petType={gameState.petType}
            onSelectPetType={handleSelectPet}
            isHardcore={isHardcore}
            comboStreak={comboStreak}
          />

          {/* Control Buttons */}
          <Controls
            isRunning={pomo.isRunning}
            accent={sessionToken}
            onToggle={pomo.toggle}
            onSkip={pomo.skip}
            onReset={pomo.reset}
          />

          {!isZenMode && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full flex flex-col items-center gap-4"
            >
              <TaskInput task={pomo.task} accent={sessionToken} onChange={pomo.setTask} />

              <div className="grid w-full gap-4 sm:grid-cols-2">
                <DailyProgress
                  todayFocus={pomo.todayFocus}
                  focusMinutes={pomo.focusMinutes}
                  dailyGoal={pomo.settings.dailyGoal}
                  accent={sessionToken}
                />

                {/* Soundscape Card Banner Trigger */}
                <div
                  onClick={() => setSoundMixerOpen(true)}
                  className="group relative flex items-center justify-between p-4 rounded-2xl glass-card border border-white/10 hover:border-amber-500/40 transition-all cursor-pointer shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="p-2.5 rounded-xl text-zinc-950 font-bold"
                      style={{ backgroundColor: sessionToken }}
                    >
                      <Volume2 className="w-5 h-5 fill-current" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-zinc-100">Multi-Channel Soundscape</h4>
                      <p className="text-[10px] text-zinc-400">Blend Rain, Lofi, Campfire & Cafe sounds</p>
                    </div>
                  </div>
                  <Sliders className="w-4 h-4 text-zinc-400 group-hover:text-amber-400 transition-colors" />
                </div>
              </div>

              <p className="text-center text-[11px] text-zinc-400 pt-1 pb-6">
                <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono bg-zinc-900/60">Space</kbd> start/pause
                {'  ·  '}
                <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono bg-zinc-900/60">S</kbd> skip
                {'  ·  '}
                <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono bg-zinc-900/60">R</kbd> reset
                {'  ·  '}
                <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono bg-zinc-900/60">Z</kbd> Zen mode
              </p>
            </motion.div>
          )}

          {/* Zen Mode Exit Button */}
          {isZenMode && (
            <button
              onClick={() => setIsZenMode(false)}
              className="flex items-center gap-2 px-4 py-2 rounded-full glass-dock border border-white/20 text-xs font-medium text-white hover:bg-white/10 transition-colors shadow-2xl animate-pulse"
            >
              <Eye className="w-4 h-4 text-amber-400" /> Exit Zen Focus Mode (Key: Z)
            </button>
          )}
        </main>
      </div>

      {/* AdSense Bottom Secondary Banner Slot */}

      {/* AdSense Bottom Secondary Banner Slot */}
      {/* {!isZenMode && <AdSlot position="bottom" />} */}

      {/* MANDATORY LEGAL & PRODUCTIVITY GUIDES FOOTER */}
      {!isZenMode && (
        <footer className="w-full py-4 text-center border-t border-white/5 bg-zinc-950/40 text-xs text-zinc-400 font-sans mb-20 sm:mb-16">
          <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4">
            <button
              onClick={() => setBlogOpen(true)}
              className="text-amber-400 font-bold hover:underline flex items-center gap-1"
            >
              📖 Focus Guides & Blog
            </button>
            <span className="text-zinc-600">·</span>
            <button
              onClick={() => {
                setLegalTab('privacy')
                setLegalOpen(true)
              }}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <span className="text-zinc-600">·</span>
            <button
              onClick={() => {
                setLegalTab('terms')
                setLegalOpen(true)
              }}
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </button>
            <span className="text-zinc-600">·</span>
            <button
              onClick={() => {
                setLegalTab('about')
                setLegalOpen(true)
              }}
              className="hover:text-white transition-colors"
            >
              About Us
            </button>
            <span className="text-zinc-600">·</span>
            <button
              onClick={() => {
                setLegalTab('contact')
                setLegalOpen(true)
              }}
              className="hover:text-white transition-colors"
            >
              Contact Us
            </button>
          </div>
          <p className="text-[11px] text-zinc-500 mt-2 font-mono">
            © {new Date().getFullYear()} ashfocus.co. All rights reserved. Designed for Deep Work & Peak Focus.
          </p>
        </footer>
      )}

      {/* FLOATING PRODUCTIVITY DOCK */}
      {!isZenMode && (
        <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[95vw] overflow-x-auto">
          <div className="flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full glass-dock border border-white/15 shadow-2xl whitespace-nowrap">
            <button
              onClick={() => setSoundMixerOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-zinc-200 hover:text-white hover:bg-white/10 transition-all"
              title="Open Sound Mixer"
            >
              <Sliders className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">Sounds</span>
            </button>

            <div className="w-px h-4 bg-white/10" />

            <button
              onClick={() => setMediaPlayerOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-zinc-200 hover:text-white hover:bg-white/10 transition-all"
              title="Spotify & YouTube Player"
            >
              <Volume2 className="w-4 h-4 text-red-400" />
              <span className="hidden sm:inline">Player</span>
            </button>

            <div className="w-px h-4 bg-white/10" />

            <button
              onClick={() => setIsHardcore((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${isHardcore
                ? 'bg-red-500/20 text-red-400 border border-red-500/40 font-bold'
                : 'text-zinc-200 hover:text-white hover:bg-white/10'
                }`}
              title="Toggle Hardcore Tab Lock"
            >
              <ShieldAlert className="w-4 h-4" />
              <span className="hidden sm:inline">{isHardcore ? 'Strict ON' : 'Strict'}</span>
            </button>

            <div className="w-px h-4 bg-white/10" />

            <button
              onClick={() => setTodoOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-zinc-200 hover:text-white hover:bg-white/10 transition-all"
              title="Open To-Do List"
            >
              <ListCheck className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">Checklist</span>
            </button>

            <div className="w-px h-4 bg-white/10" />

            <button
              onClick={() => setScratchpadOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-zinc-200 hover:text-white hover:bg-white/10 transition-all"
              title="Open Notes Scratchpad"
            >
              <StickyNote className="w-4 h-4 text-blue-400" />
              <span className="hidden sm:inline">Scratchpad</span>
            </button>

            <div className="w-px h-4 bg-white/10" />

            <button
              onClick={() => setDistractionLoggerOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-zinc-200 hover:text-white hover:bg-white/10 transition-all"
              title="Park Intrusive Thoughts & Urges"
            >
              <Brain className="w-4 h-4 text-purple-400" />
              <span className="hidden sm:inline">Urges</span>
            </button>

            <div className="w-px h-4 bg-white/10" />

            <button
              onClick={() => setShareOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-zinc-200 hover:text-white hover:bg-white/10 transition-all"
              title="Share My Stats Card"
            >
              <Share2 className="w-4 h-4 text-purple-400" />
              <span className="hidden sm:inline">Share</span>
            </button>
          </div>
        </div>
      )}

      {/* FLOATING DRAWERS & MODALS */}
      <SoundMixerDrawer
        isOpen={soundMixerOpen}
        onClose={() => setSoundMixerOpen(false)}
        accent={sessionToken}
      />

      <MediaPlayerWidget
        isOpen={mediaPlayerOpen}
        onClose={() => setMediaPlayerOpen(false)}
        accent={sessionToken}
      />

      <TodoWidget
        isOpen={todoOpen}
        onClose={() => setTodoOpen(false)}
        accent={sessionToken}
      />

      <ScratchpadWidget
        isOpen={scratchpadOpen}
        onClose={() => setScratchpadOpen(false)}
        accent={sessionToken}
      />

      <ShareStatsModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        todayMinutes={pomo.todayFocus}
        completedFocus={pomo.completedFocus}
        dailyGoal={pomo.settings.dailyGoal}
        accent={sessionToken}
      />

      <ShopModal
        isOpen={shopOpen}
        onClose={() => setShopOpen(false)}
        coins={gameState.coins}
        unlockedThemes={gameState.unlockedThemes}
        currentEnv={environment}
        onSelectTheme={setEnvironment}
        onUpdateGamification={refreshGameState}
      />

      <QuestsModal
        isOpen={questsOpen}
        onClose={() => setQuestsOpen(false)}
        quests={gameState.quests}
        onUpdateGamification={refreshGameState}
      />

      <LeaderboardModal
        isOpen={leaderboardOpen}
        onClose={() => setLeaderboardOpen(false)}
        userLevel={gameState.level}
        userHours={gameState.focusedMinutesToday / 60}
      />

      <MysteryChestModal
        isOpen={chestOpen}
        onClose={() => setChestOpen(false)}
        onUpdateGamification={refreshGameState}
      />

      <StrictWarningModal
        isOpen={strictWarningOpen}
        countdown={strictCountdown}
        onReturn={() => setStrictWarningOpen(false)}
      />

      <EyeRestModal
        isOpen={eyeRestOpen}
        onClose={() => setEyeRestOpen(false)}
        onClaim={handleClaimEyeRest}
      />

      <PersonaQuizModal
        isOpen={personaOpen}
        onClose={() => setPersonaOpen(false)}
        onSelectEnvironment={setEnvironment}
      />

      <StudyRoomModal
        isOpen={roomsOpen}
        onClose={() => setRoomsOpen(false)}
      />

      <DistractionLoggerWidget
        isOpen={distractionLoggerOpen}
        onClose={() => setDistractionLoggerOpen(false)}
        accent={sessionToken}
      />

      <AISoundGeneratorModal
        isOpen={aiSoundOpen}
        onClose={() => setAiSoundOpen(false)}
        accent={sessionToken}
      />

      <PlanetaryGlobeModal
        isOpen={globeOpen}
        onClose={() => setGlobeOpen(false)}
      />

      <WorldBossModal
        isOpen={bossOpen}
        onClose={() => setBossOpen(false)}
        onUpdateGamification={refreshGameState}
      />

      <ProUpgradeModal
        isOpen={proOpen}
        onClose={() => setProOpen(false)}
      />

      <TreeCampaignModal
        isOpen={earthOpen}
        onClose={() => setEarthOpen(false)}
        coins={gameState.coins}
        onUpdateGamification={refreshGameState}
      />

      <ProofOfWorkModal
        isOpen={proofOpen}
        onClose={() => setProofOpen(false)}
        userLevel={gameState.level}
        userHours={gameState.focusedMinutesToday / 60}
      />

      <QrSyncModal
        isOpen={qrOpen}
        onClose={() => setQrOpen(false)}
      />

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        userLevel={gameState.level}
        coins={gameState.coins}
        userHours={gameState.focusedMinutesToday / 60}
        onUpdateGamification={refreshGameState}
      />

      <IntegrationsModal
        isOpen={integrationsOpen}
        onClose={() => setIntegrationsOpen(false)}
      />

      <ProductivityBlogModal
        isOpen={blogOpen}
        onClose={() => setBlogOpen(false)}
      />

      <LegalModal
        isOpen={legalOpen}
        onClose={() => setLegalOpen(false)}
        initialTab={legalTab}
      />

      <SettingsModal
        open={settingsOpen}
        settings={pomo.settings}
        accent={sessionToken}
        onClose={() => setSettingsOpen(false)}
        onChange={pomo.updateSettings}
        onResetTimer={pomo.reset}
      />
    </div>
  )
}
