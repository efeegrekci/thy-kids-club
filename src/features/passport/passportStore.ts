import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type PilotLevel = 'rookie' | 'pilot' | 'captain'

export interface Badge {
  id: string
  nameKey: string       // i18n anahtarı
  descriptionKey: string
  iconEmoji: string
  earnedAt: number
}

export interface CountryStamp {
  countryCode: string
  countryName: string
  stampedAt: number
}

interface PassportStore {
  points: number
  level: PilotLevel
  badges: Badge[]
  stamps: CountryStamp[]
  addPoints: (amount: number) => void
  earnBadge: (badge: Omit<Badge, 'earnedAt'>) => void
  addStamp: (stamp: Omit<CountryStamp, 'stampedAt'>) => void
  hasBadge: (id: string) => boolean
  hasStamp: (countryCode: string) => boolean
  reset: () => void
}

function computeLevel(points: number): PilotLevel {
  if (points >= 500) return 'captain'
  if (points >= 200) return 'pilot'
  return 'rookie'
}

export const usePassportStore = create<PassportStore>()(
  persist(
    (set, get) => ({
      points: 0,
      level: 'rookie',
      badges: [],
      stamps: [],

      addPoints: amount =>
        set(state => {
          const newPoints = state.points + amount
          return { points: newPoints, level: computeLevel(newPoints) }
        }),

      earnBadge: badge => {
        if (get().hasBadge(badge.id)) return
        set(state => ({
          badges: [...state.badges, { ...badge, earnedAt: Date.now() }],
        }))
      },

      addStamp: stamp => {
        if (get().hasStamp(stamp.countryCode)) return
        set(state => ({
          stamps: [...state.stamps, { ...stamp, stampedAt: Date.now() }],
        }))
      },

      hasBadge: id => get().badges.some(b => b.id === id),
      hasStamp: countryCode => get().stamps.some(s => s.countryCode === countryCode),

      reset: () => set({ points: 0, level: 'rookie', badges: [], stamps: [] }),
    }),
    { name: 'thy-kids:passport' }
  )
)
