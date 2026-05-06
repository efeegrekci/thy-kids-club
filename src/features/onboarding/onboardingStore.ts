import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AgeGroupKey, SupportedLanguage } from '@shared/constants'
import { STORAGE_KEYS } from '@shared/constants'

interface OnboardingStore {
  ageGroup: AgeGroupKey | null
  language: SupportedLanguage
  isDone: boolean
  setAgeGroup: (group: AgeGroupKey) => void
  setLanguage: (lang: SupportedLanguage) => void
  complete: () => void
  reset: () => void
}

export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    set => ({
      ageGroup: null,
      language: 'tr',
      isDone: false,
      setAgeGroup: (group: AgeGroupKey) => set({ ageGroup: group }),
      setLanguage: (lang: SupportedLanguage) => set({ language: lang }),
      complete: () => set({ isDone: true }),
      reset: () => set({ ageGroup: null, language: 'tr', isDone: false }),
    }),
    {
      name: STORAGE_KEYS.ONBOARDING_DONE,
      partialize: state => ({
        ageGroup: state.ageGroup,
        language: state.language,
        isDone: state.isDone,
      }),
    }
  )
)
