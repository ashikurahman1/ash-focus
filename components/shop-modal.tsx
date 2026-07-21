'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Coins, Lock, Check, X, Sparkles, Gamepad2, Palette, Dog, Music2 } from 'lucide-react'
import { gamification, type PetType } from '@/lib/gamification'
import type { EnvironmentId } from '@/components/environment-selector'

export interface ShopItem {
  id: EnvironmentId
  name: string
  description: string
  price: number
  gradient: string
  previewColor: string
}

export interface PetToyItem {
  id: string
  name: string
  description: string
  price: number
  icon: string
}

export interface PetAvatarItem {
  id: PetType
  name: string
  description: string
  price: number
  icon: string
}

export interface AudioPackItem {
  id: string
  name: string
  description: string
  price: number
  icon: string
}

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'cyberpunk-rain',
    name: 'Cyberpunk Rain',
    description: 'Neon city vibes with falling raindrop canvas',
    price: 0,
    gradient: 'from-cyan-900/60 via-purple-950/70 to-slate-950',
    previewColor: '#06b6d4',
  },
  {
    id: 'pixel-cafe',
    name: 'Cozy Pixel Cafe',
    description: 'Warm cafe ambiance with floating coffee steam',
    price: 0,
    gradient: 'from-amber-950/60 via-stone-900/70 to-zinc-950',
    previewColor: '#f59e0b',
  },
  {
    id: 'space-nebula',
    name: 'Space Nebula',
    description: 'Deep purple cosmic space with twinkling stars',
    price: 0,
    gradient: 'from-indigo-950/70 via-purple-950/80 to-black',
    previewColor: '#a855f7',
  },
  {
    id: 'forest-cabin',
    name: 'Forest Cabin',
    description: 'Teal wood cabin with floating fireflies',
    price: 0,
    gradient: 'from-emerald-950/60 via-teal-950/70 to-zinc-950',
    previewColor: '#10b981',
  },
  {
    id: 'tokyo-rain',
    name: 'Tokyo Night Rain',
    description: 'Electric magenta reflections in Shinjuku alleys',
    price: 60,
    gradient: 'from-fuchsia-950/70 via-pink-950/80 to-zinc-950',
    previewColor: '#ec4899',
  },
  {
    id: 'sunset-beach',
    name: 'Lo-Fi Sunset Beach',
    description: 'Relaxing twilight waves and retro sun gradient',
    price: 75,
    gradient: 'from-orange-950/70 via-rose-950/80 to-zinc-950',
    previewColor: '#f97316',
  },
  {
    id: 'matrix-code',
    name: 'Matrix Digital Rain',
    description: 'Glitch green cascade for hardcore coders',
    price: 90,
    gradient: 'from-green-950/80 via-emerald-950/90 to-black',
    previewColor: '#22c55e',
  },
  {
    id: 'aurora-borealis',
    name: 'Nordic Aurora Borealis',
    description: 'Ethereal green and violet polar sky waves',
    price: 120,
    gradient: 'from-teal-950/80 via-indigo-950/90 to-black',
    previewColor: '#14b8a6',
  },
]

export const PET_AVATARS: PetAvatarItem[] = [
  { id: 'shiba', name: 'Loyal Shiba Inu', description: 'Energetic focus pup', price: 0, icon: '🐕' },
  { id: 'cat', name: 'Neon Cyber Cat', description: 'Calm purring companion', price: 0, icon: '🐈' },
  { id: 'bonsai', name: 'Zen Bonsai Tree', description: 'Peaceful growing plant', price: 0, icon: '🪴' },
  { id: 'dragon', name: 'Mythic Cyber Dragon', description: 'Legendary focus beast', price: 150, icon: '🐉' },
  { id: 'phoenix', name: 'Golden Phoenix', description: 'Reborn focus bird', price: 250, icon: '🦅' },
]

export const PET_TOYS: PetToyItem[] = [
  { id: 'headphones', name: 'Cyberpunk Headphones', description: 'RGB glow headphones for pet', price: 40, icon: '🎧' },
  { id: 'bone', name: 'Golden Bone & Bowl', description: 'Shiny golden bone toy', price: 50, icon: '🦴' },
  { id: 'scratcher', name: 'Cozy Cat Scratcher', description: 'Fun scratcher tower', price: 45, icon: '🐈' },
  { id: 'lamp', name: 'Zen Lotus Lamp', description: 'Calming lotus lamp accessory', price: 60, icon: '🏮' },
  { id: 'goggles', name: 'Neon VR Goggles', description: 'Futuristic VR headset for pet', price: 70, icon: '🥽' },
  { id: 'wand', name: 'Wizard Magic Wand', description: 'Enchanted star magic wand', price: 85, icon: '🪄' },
  { id: 'sword', name: 'Samurai Katana', description: 'Legendary samurai blade', price: 120, icon: '⚔️' },
  { id: 'collar', name: 'Diamond Collar', description: 'Royal diamond pet collar', price: 150, icon: '💎' },
]

export const AUDIO_PACKS: AudioPackItem[] = [
  { id: '432hz', name: '432Hz Healing Frequency', description: 'Harmonic natural resonance audio', price: 50, icon: '🎼' },
  { id: '528hz', name: 'Solfeggio 528Hz Miracle', description: 'DNA repair & deep relaxation', price: 75, icon: '✨' },
  { id: 'deep-alpha', name: 'Deep Alpha Flow 10Hz', description: 'Peak focus alpha brainwave', price: 80, icon: '🧠' },
  { id: 'gamma-boost', name: 'Gamma Memory Boost 40Hz', description: 'High cognitive intensity wave', price: 100, icon: '⚡' },
]

interface ShopModalProps {
  isOpen: boolean
  onClose: () => void
  coins: number
  unlockedThemes: string[]
  currentEnv: EnvironmentId
  onSelectTheme: (themeId: EnvironmentId) => void
  onUpdateGamification: () => void
}

export function ShopModal({
  isOpen,
  onClose,
  coins,
  unlockedThemes,
  currentEnv,
  onSelectTheme,
  onUpdateGamification,
}: ShopModalProps) {
  const [tab, setTab] = useState<'themes' | 'pets' | 'toys' | 'audio'>('themes')
  const [unlockedToys, setUnlockedToys] = useState<string[]>([])
  const [equippedToys, setEquippedToys] = useState<string[]>([])
  const [unlockedPets, setUnlockedPets] = useState<string[]>(['shiba', 'cat', 'bonsai'])
  const [unlockedAudio, setUnlockedAudio] = useState<string[]>([])
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null)

  useEffect(() => {
    try {
      const savedUnlocked = localStorage.getItem('ashfocus.co_unlocked_toys')
      if (savedUnlocked) setUnlockedToys(JSON.parse(savedUnlocked))

      const savedEquipped = localStorage.getItem('ashfocus.co_equipped_toys')
      if (savedEquipped) setEquippedToys(JSON.parse(savedEquipped))

      const savedPets = localStorage.getItem('ashfocus.co_unlocked_pets')
      if (savedPets) setUnlockedPets(JSON.parse(savedPets))

      const savedAudio = localStorage.getItem('ashfocus.co_unlocked_audio')
      if (savedAudio) setUnlockedAudio(JSON.parse(savedAudio))
    } catch {
      /* noop */
    }
  }, [])

  const handleUnlockTheme = (item: ShopItem) => {
    if (coins < item.price) {
      setFeedbackMsg('Need more Focus Coins! Complete sessions to earn coins.')
      setTimeout(() => setFeedbackMsg(null), 3000)
      return
    }

    const success = gamification.unlockTheme(item.id, item.price)
    if (success) {
      onUpdateGamification()
      onSelectTheme(item.id)
      setFeedbackMsg(`Unlocked ${item.name}! 🎉`)
      setTimeout(() => setFeedbackMsg(null), 3000)
    }
  }

  const handleUnlockToy = (toy: PetToyItem) => {
    if (coins < toy.price) {
      setFeedbackMsg('Need more Focus Coins! Complete sessions to earn coins.')
      setTimeout(() => setFeedbackMsg(null), 3000)
      return
    }

    const state = gamification.getState()
    state.coins -= toy.price
    localStorage.setItem('ashfocus.co_gamification_v2', JSON.stringify(state))
    onUpdateGamification()

    const updatedUnlocked = [...unlockedToys, toy.id]
    const updatedEquipped = [...equippedToys, toy.id]
    setUnlockedToys(updatedUnlocked)
    setEquippedToys(updatedEquipped)

    try {
      localStorage.setItem('ashfocus.co_unlocked_toys', JSON.stringify(updatedUnlocked))
      localStorage.setItem('ashfocus.co_equipped_toys', JSON.stringify(updatedEquipped))
    } catch {
      /* noop */
    }

    setFeedbackMsg(`Bought & Equipped ${toy.name}! ${toy.icon}`)
    setTimeout(() => setFeedbackMsg(null), 3000)
  }

  const handleUnlockPet = (pet: PetAvatarItem) => {
    if (coins < pet.price) {
      setFeedbackMsg('Need more Focus Coins! Complete sessions to earn coins.')
      setTimeout(() => setFeedbackMsg(null), 3000)
      return
    }

    const state = gamification.getState()
    state.coins -= pet.price
    state.petType = pet.id
    localStorage.setItem('ashfocus.co_gamification_v2', JSON.stringify(state))
    onUpdateGamification()

    const updated = [...unlockedPets, pet.id]
    setUnlockedPets(updated)
    try {
      localStorage.setItem('ashfocus.co_unlocked_pets', JSON.stringify(updated))
    } catch {
      /* noop */
    }

    setFeedbackMsg(`Unlocked & Selected ${pet.name}! ${pet.icon}`)
    setTimeout(() => setFeedbackMsg(null), 3000)
  }

  const handleUnlockAudio = (audio: AudioPackItem) => {
    if (coins < audio.price) {
      setFeedbackMsg('Need more Focus Coins! Complete sessions to earn coins.')
      setTimeout(() => setFeedbackMsg(null), 3000)
      return
    }

    const state = gamification.getState()
    state.coins -= audio.price
    localStorage.setItem('ashfocus.co_gamification_v2', JSON.stringify(state))
    onUpdateGamification()

    const updated = [...unlockedAudio, audio.id]
    setUnlockedAudio(updated)
    try {
      localStorage.setItem('ashfocus.co_unlocked_audio', JSON.stringify(updated))
    } catch {
      /* noop */
    }

    setFeedbackMsg(`Unlocked Audio Pack: ${audio.name}! ${audio.icon}`)
    setTimeout(() => setFeedbackMsg(null), 3000)
  }

  const handleToggleEquipToy = (toyId: string) => {
    let updated: string[]
    if (equippedToys.includes(toyId)) {
      updated = equippedToys.filter((id) => id !== toyId)
    } else {
      updated = [...equippedToys, toyId]
    }
    setEquippedToys(updated)
    try {
      localStorage.setItem('ashfocus.co_equipped_toys', JSON.stringify(updated))
    } catch {
      /* noop */
    }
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
            className="relative z-10 w-full max-w-2xl glass-card rounded-2xl border border-white/10 p-6 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-base text-zinc-100">ashfocus.co In-App Marketplace</h3>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-xs font-bold text-amber-300">
                  <Coins className="w-4 h-4 text-amber-400" />
                  <span>{coins} Coins</span>
                </div>
                <button
                  onClick={onClose}
                  className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Shop Categories Tabs */}
            <div className="flex items-center gap-1.5 mb-4 overflow-x-auto pb-1">
              <button
                onClick={() => setTab('themes')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border flex-1 whitespace-nowrap ${tab === 'themes'
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 shadow-md'
                    : 'bg-zinc-900/60 border-white/5 text-zinc-400 hover:text-white'
                  }`}
              >
                <Palette className="w-3.5 h-3.5" /> Themes ({SHOP_ITEMS.length})
              </button>
              <button
                onClick={() => setTab('pets')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border flex-1 whitespace-nowrap ${tab === 'pets'
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-md'
                    : 'bg-zinc-900/60 border-white/5 text-zinc-400 hover:text-white'
                  }`}
              >
                <Dog className="w-3.5 h-3.5" /> Pet Avatars 🐕
              </button>
              <button
                onClick={() => setTab('toys')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border flex-1 whitespace-nowrap ${tab === 'toys'
                    ? 'bg-purple-500/15 border-purple-500/40 text-purple-300 shadow-md'
                    : 'bg-zinc-900/60 border-white/5 text-zinc-400 hover:text-white'
                  }`}
              >
                <Gamepad2 className="w-3.5 h-3.5" /> Pet Toys 🦴
              </button>
              <button
                onClick={() => setTab('audio')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border flex-1 whitespace-nowrap ${tab === 'audio'
                    ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300 shadow-md'
                    : 'bg-zinc-900/60 border-white/5 text-zinc-400 hover:text-white'
                  }`}
              >
                <Music2 className="w-3.5 h-3.5" /> Audio Packs 🎼
              </button>
            </div>

            {/* Feedback alert */}
            {feedbackMsg && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-xs font-medium text-amber-200 text-center"
              >
                {feedbackMsg}
              </motion.div>
            )}

            {/* Themes Grid */}
            {tab === 'themes' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
                {SHOP_ITEMS.map((item) => {
                  const isUnlocked = unlockedThemes.includes(item.id) || item.price === 0
                  const isActive = currentEnv === item.id

                  return (
                    <div
                      key={item.id}
                      className={`relative p-4 rounded-xl border transition-all duration-300 overflow-hidden flex flex-col justify-between ${isActive
                          ? 'border-amber-400 shadow-lg ring-1 ring-amber-400/50'
                          : 'border-white/10 bg-zinc-900/60 hover:border-white/20'
                        }`}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-40 pointer-events-none`} />

                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-bold text-sm text-white">{item.name}</h4>
                          {!isUnlocked && (
                            <div className="flex items-center gap-1 text-xs font-bold text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/30">
                              <Coins className="w-3 h-3 text-amber-400" />
                              {item.price}
                            </div>
                          )}
                        </div>
                        <p className="text-[11px] text-zinc-300 leading-relaxed mb-3">{item.description}</p>
                      </div>

                      <div className="relative z-10 pt-2">
                        {isActive ? (
                          <div className="flex items-center justify-center gap-1.5 w-full py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-semibold text-xs">
                            <Check className="w-3.5 h-3.5" /> Equipped
                          </div>
                        ) : isUnlocked ? (
                          <button
                            onClick={() => onSelectTheme(item.id)}
                            className="w-full py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white font-semibold text-xs transition-colors"
                          >
                            Apply Theme
                          </button>
                        ) : (
                          <button
                            onClick={() => handleUnlockTheme(item)}
                            className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 font-bold text-xs hover:brightness-110 transition-all shadow-md active:scale-95"
                          >
                            <Lock className="w-3.5 h-3.5" /> Unlock Theme ({item.price} 🪙)
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Pets Grid */}
            {tab === 'pets' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
                {PET_AVATARS.map((pet) => {
                  const isOwned = unlockedPets.includes(pet.id) || pet.price === 0
                  const currentPet = gamification.getState().petType === pet.id

                  return (
                    <div
                      key={pet.id}
                      className={`relative p-4 rounded-xl border transition-all duration-300 flex flex-col justify-between ${currentPet
                          ? 'border-emerald-400 bg-emerald-950/30 shadow-lg'
                          : 'border-white/10 bg-zinc-900/60 hover:border-white/20'
                        }`}
                    >
                      <div className="flex items-start gap-3 mb-2">
                        <span className="text-3xl">{pet.icon}</span>
                        <div>
                          <h4 className="font-bold text-xs text-white">{pet.name}</h4>
                          <p className="text-[10px] text-zinc-400">{pet.description}</p>
                        </div>
                      </div>

                      <div className="pt-2">
                        {currentPet ? (
                          <div className="flex items-center justify-center gap-1.5 w-full py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-semibold text-xs">
                            Active Companion ✓
                          </div>
                        ) : isOwned ? (
                          <button
                            onClick={() => {
                              gamification.setPetType(pet.id)
                              onUpdateGamification()
                            }}
                            className="w-full py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-xs"
                          >
                            Select Pet
                          </button>
                        ) : (
                          <button
                            onClick={() => handleUnlockPet(pet)}
                            className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-400 text-zinc-950 font-bold text-xs hover:brightness-110 transition-all shadow-md active:scale-95"
                          >
                            Unlock Avatar ({pet.price} 🪙)
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Toys Grid */}
            {tab === 'toys' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
                {PET_TOYS.map((toy) => {
                  const isOwned = unlockedToys.includes(toy.id)
                  const isEquipped = equippedToys.includes(toy.id)

                  return (
                    <div
                      key={toy.id}
                      className={`relative p-4 rounded-xl border transition-all duration-300 flex flex-col justify-between ${isEquipped
                          ? 'border-purple-400 bg-purple-950/30 shadow-lg'
                          : 'border-white/10 bg-zinc-900/60 hover:border-white/20'
                        }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{toy.icon}</span>
                          <div>
                            <h4 className="font-bold text-xs text-white">{toy.name}</h4>
                            <p className="text-[10px] text-zinc-400">{toy.description}</p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2">
                        {isOwned ? (
                          <button
                            onClick={() => handleToggleEquipToy(toy.id)}
                            className={`w-full py-1.5 rounded-lg font-semibold text-xs transition-colors ${isEquipped
                                ? 'bg-purple-500 text-white border border-purple-400'
                                : 'bg-white/10 hover:bg-white/20 text-zinc-200'
                              }`}
                          >
                            {isEquipped ? 'Equipped ✓' : 'Equip Toy'}
                          </button>
                        ) : (
                          <button
                            onClick={() => handleUnlockToy(toy)}
                            className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold text-xs hover:brightness-110 transition-all shadow-md active:scale-95"
                          >
                            Buy Toy ({toy.price} 🪙)
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Audio Packs Grid */}
            {tab === 'audio' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
                {AUDIO_PACKS.map((audio) => {
                  const isOwned = unlockedAudio.includes(audio.id)

                  return (
                    <div
                      key={audio.id}
                      className="relative p-4 rounded-xl border border-white/10 bg-zinc-900/60 hover:border-white/20 flex flex-col justify-between"
                    >
                      <div className="flex items-start gap-2.5 mb-2">
                        <span className="text-2xl">{audio.icon}</span>
                        <div>
                          <h4 className="font-bold text-xs text-white">{audio.name}</h4>
                          <p className="text-[10px] text-zinc-400">{audio.description}</p>
                        </div>
                      </div>

                      <div className="pt-2">
                        {isOwned ? (
                          <div className="flex items-center justify-center gap-1.5 w-full py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-semibold text-xs">
                            Unlocked ✓
                          </div>
                        ) : (
                          <button
                            onClick={() => handleUnlockAudio(audio)}
                            className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-zinc-950 font-bold text-xs hover:brightness-110 transition-all shadow-md active:scale-95"
                          >
                            Unlock Audio Pack ({audio.price} 🪙)
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
