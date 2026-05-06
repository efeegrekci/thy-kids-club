import { create } from 'zustand'

export interface PopupItem {
  id: string
  countryCode?: string
  priority: number
  openedAt: number
}

interface PopupStore {
  queue: PopupItem[]
  activePopup: PopupItem | null
  enqueue: (item: Omit<PopupItem, 'openedAt'>) => void
  closeActive: () => void
  clearAll: () => void
}

export const usePopupStore = create<PopupStore>((set, get) => ({
  queue: [],
  activePopup: null,

  enqueue: item => {
    const newItem: PopupItem = { ...item, openedAt: Date.now() }
    set(state => {
      const sorted = [...state.queue, newItem].sort((a, b) => b.priority - a.priority)
      const active = state.activePopup ?? sorted.shift() ?? null
      return { queue: sorted, activePopup: active ?? newItem }
    })
  },

  closeActive: () => {
    const { queue } = get()
    const [next, ...rest] = queue
    set({ activePopup: next ?? null, queue: rest })
  },

  clearAll: () => set({ queue: [], activePopup: null }),
}))
