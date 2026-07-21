export type PetType = 'shiba' | 'cat' | 'bonsai' | 'dragon' | 'phoenix'

export interface Quest {
  id: string
  title: string
  description: string
  progress: number
  goal: number
  rewardCoins: number
  rewardXp: number
  claimed: boolean
}

export interface GamificationState {
  coins: number
  xp: number
  level: number
  petEnergy: number
  petType: PetType
  unlockedThemes: string[]
  completedSessions: number
  focusedMinutesToday: number
  quests: Quest[]
}

export const LEVEL_TITLES: Record<number, string> = {
  1: 'Focus Novice',
  2: 'Focus Apprentice',
  3: 'Flow Explorer',
  4: 'Concentration Specialist',
  5: 'Focus Knight ⚔️',
  7: 'Mindful Strategist',
  10: 'Focus Master 🏆',
  15: 'Zen Grandmaster 🧘',
  20: 'Zen Archmage ✨',
}

export const DEFAULT_QUESTS: Quest[] = [
  {
    id: 'first-focus',
    title: 'First Focus Session',
    description: 'Complete 1 Focus Session today',
    progress: 0,
    goal: 1,
    rewardCoins: 20,
    rewardXp: 100,
    claimed: false,
  },
  {
    id: 'marathon',
    title: 'Deep Work Sprint',
    description: 'Focus for 50 minutes in total today',
    progress: 0,
    goal: 50,
    rewardCoins: 50,
    rewardXp: 250,
    claimed: false,
  },
  {
    id: 'audio-mixer',
    title: 'Soundscape Master',
    description: 'Listen to ambient soundscapes while focusing',
    progress: 1,
    goal: 1,
    rewardCoins: 15,
    rewardXp: 50,
    claimed: false,
  },
  {
    id: 'combo-frenzy',
    title: 'Combo Multiplier Frenzy',
    description: 'Achieve a 3x Combo Streak in continuous focus',
    progress: 0,
    goal: 3,
    rewardCoins: 40,
    rewardXp: 200,
    claimed: false,
  },
  {
    id: 'world-boss',
    title: 'World Boss Slayer',
    description: 'Inflict focus damage on weekly World Boss',
    progress: 0,
    goal: 1,
    rewardCoins: 60,
    rewardXp: 300,
    claimed: false,
  },
  {
    id: 'earth-hero',
    title: 'Real Earth Guardian',
    description: 'Plant 1 real-world tree using Focus Coins',
    progress: 0,
    goal: 1,
    rewardCoins: 100,
    rewardXp: 500,
    claimed: false,
  },
  {
    id: 'park-urges',
    title: 'Distraction Parking',
    description: 'Park 3 intrusive thoughts or social media urges',
    progress: 0,
    goal: 3,
    rewardCoins: 25,
    rewardXp: 120,
    claimed: false,
  },
  {
    id: 'ai-binaural',
    title: 'AI Mind-State Explorer',
    description: 'Synthesize custom AI Binaural Beats audio stream',
    progress: 0,
    goal: 1,
    rewardCoins: 30,
    rewardXp: 150,
    claimed: false,
  },
]

const STORAGE_KEY = 'ashfocus.co_gamification_v2'

export class GamificationEngine {
  private state: GamificationState = {
    coins: 50, // Welcome bonus
    xp: 0,
    level: 1,
    petEnergy: 80,
    petType: 'shiba',
    unlockedThemes: ['cyberpunk-rain', 'pixel-cafe', 'space-nebula', 'forest-cabin'],
    completedSessions: 0,
    focusedMinutesToday: 0,
    quests: DEFAULT_QUESTS,
  }

  constructor() {
    this.load()
  }

  public getState(): GamificationState {
    return { ...this.state }
  }

  private load() {
    if (typeof window === 'undefined') return
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      if (data) {
        this.state = { ...this.state, ...JSON.parse(data) }
      }
    } catch {
      /* noop */
    }
  }

  private save() {
    if (typeof window === 'undefined') return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state))
    } catch {
      /* noop */
    }
  }

  public setPetType(type: PetType) {
    this.state.petType = type
    this.save()
  }

  public completeSession(minutes = 25) {
    this.state.completedSessions += 1
    this.state.focusedMinutesToday += minutes

    // Add Coins & XP
    const coinsEarned = 15
    const xpEarned = minutes * 10

    this.state.coins += coinsEarned
    this.state.xp += xpEarned

    // Boost Pet Energy
    this.state.petEnergy = Math.min(100, this.state.petEnergy + 25)

    // Level calculation (Level = floor(sqrt(XP / 100)) + 1)
    const newLevel = Math.max(1, Math.floor(Math.sqrt(this.state.xp / 100)) + 1)
    this.state.level = newLevel

    // Update quest progress
    this.state.quests = this.state.quests.map((q) => {
      if (q.id === 'first-focus') {
        return { ...q, progress: Math.min(q.goal, q.progress + 1) }
      }
      if (q.id === 'marathon') {
        return { ...q, progress: Math.min(q.goal, q.progress + minutes) }
      }
      if (q.id === 'combo-frenzy') {
        return { ...q, progress: Math.min(q.goal, q.progress + 1) }
      }
      return q
    })

    this.save()
    return { coinsEarned, xpEarned, newLevel }
  }

  public claimQuest(questId: string) {
    const quest = this.state.quests.find((q) => q.id === questId)
    if (!quest || quest.claimed || quest.progress < quest.goal) return false

    quest.claimed = true
    this.state.coins += quest.rewardCoins
    this.state.xp += quest.rewardXp

    const newLevel = Math.max(1, Math.floor(Math.sqrt(this.state.xp / 100)) + 1)
    this.state.level = newLevel

    this.save()
    return true
  }

  public unlockTheme(themeId: string, cost: number) {
    if (this.state.coins < cost) return false
    if (this.state.unlockedThemes.includes(themeId)) return true

    this.state.coins -= cost
    this.state.unlockedThemes.push(themeId)
    this.save()
    return true
  }
}

export const gamification = new GamificationEngine()
