import { create } from 'zustand'

export type QuizStatus = 'idle' | 'active' | 'answered' | 'completed'

export interface QuizQuestion {
  id: string
  text: string
  options: string[]
  correctIndex: number
  imageUrl?: string
  countryCode?: string
  minAge: number
  maxAge: number
}

interface QuizStore {
  status: QuizStatus
  currentQuestion: QuizQuestion | null
  selectedIndex: number | null
  score: number
  streakCount: number
  open: (question: QuizQuestion) => void
  answer: (index: number) => void
  close: () => void
  reset: () => void
}

export const useQuizStore = create<QuizStore>((set, get) => ({
  status: 'idle',
  currentQuestion: null,
  selectedIndex: null,
  score: 0,
  streakCount: 0,

  open: question => set({ status: 'active', currentQuestion: question, selectedIndex: null }),

  answer: index => {
    const { currentQuestion, score, streakCount } = get()
    if (!currentQuestion || get().status !== 'active') return

    const correct = index === currentQuestion.correctIndex
    set({
      status: 'answered',
      selectedIndex: index,
      score: correct ? score + 25 : score,
      streakCount: correct ? streakCount + 1 : 0,
    })
  },

  close: () => set({ status: 'idle', currentQuestion: null, selectedIndex: null }),

  reset: () => set({ status: 'idle', currentQuestion: null, selectedIndex: null, score: 0, streakCount: 0 }),
}))
