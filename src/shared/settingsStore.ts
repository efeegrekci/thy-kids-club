import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SettingsStore {
  reduceMotion: boolean
  highContrast: boolean
  setReduceMotion: (v: boolean) => void
  setHighContrast: (v: boolean) => void
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    set => ({
      reduceMotion: false,
      highContrast: false,
      setReduceMotion: v => set({ reduceMotion: v }),
      setHighContrast: v => set({ highContrast: v }),
    }),
    { name: 'thy-kids:settings' }
  )
)
