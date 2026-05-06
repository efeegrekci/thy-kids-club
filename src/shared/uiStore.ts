import { create } from 'zustand'

export type ActiveView = 'map' | 'flightInfo' | 'funFacts' | 'games' | 'passport' | 'settings'

interface UIStore {
  activeView: ActiveView
  isMenuOpen: boolean
  setActiveView: (view: ActiveView) => void
  toggleMenu: () => void
  closeMenu: () => void
}

export const useUIStore = create<UIStore>(set => ({
  activeView: 'map',
  isMenuOpen: false,
  setActiveView: view => set({ activeView: view }),
  toggleMenu: () => set(state => ({ isMenuOpen: !state.isMenuOpen })),
  closeMenu: () => set({ isMenuOpen: false }),
}))
