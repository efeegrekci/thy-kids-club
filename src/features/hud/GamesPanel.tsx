import { memo, useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import { usePassportStore } from '@features/passport/passportStore'
import { useOnboardingStore } from '@features/onboarding/onboardingStore'
import { QuizModal } from '@features/quiz/QuizModal'
import { getAllQuestions, type LoadedQuestion } from '@features/quiz/quizLoader'
import styles from './GamesPanel.module.css'

const DECK_KEY = 'quiz_deck_ids'
const INDEX_KEY = 'quiz_current_index'

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function loadSession(allQ: LoadedQuestion[]): { deck: LoadedQuestion[]; index: number } | null {
  try {
    const ids = localStorage.getItem(DECK_KEY)
    const idx = localStorage.getItem(INDEX_KEY)
    if (!ids || idx === null) return null
    const idArr: string[] = JSON.parse(ids)
    const qMap = Object.fromEntries(allQ.map(q => [q.id, q]))
    const deck = idArr.map(id => qMap[id]).filter(Boolean)
    if (deck.length === 0) return null
    return { deck, index: Math.min(parseInt(idx, 10), deck.length - 1) }
  } catch { return null }
}

function saveSession(deck: LoadedQuestion[], index: number) {
  localStorage.setItem(DECK_KEY, JSON.stringify(deck.map(q => q.id)))
  localStorage.setItem(INDEX_KEY, String(index))
}

function clearSession() {
  localStorage.removeItem(DECK_KEY)
  localStorage.removeItem(INDEX_KEY)
}

export const GamesPanel = memo(function GamesPanel() {
  const points = usePassportStore(s => s.points)
  const level = usePassportStore(s => s.level)
  const ageGroup = useOnboardingStore(s => s.ageGroup)

  const [deck, setDeck] = useState<LoadedQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [quizOpen, setQuizOpen] = useState(false)

  const LEVEL_LABELS: Record<string, string> = {
    rookie: '🐣 Çaylak Pilot',
    pilot: '✈️ Pilot',
    captain: '🎖️ Kaptan',
  }

  const startOrResume = useCallback(() => {
    const allQ = getAllQuestions(ageGroup)
    const session = loadSession(allQ)
    if (session && session.index < session.deck.length) {
      setDeck(session.deck)
      setCurrentIndex(session.index)
    } else {
      const shuffled = shuffle(allQ)
      setDeck(shuffled)
      setCurrentIndex(0)
      saveSession(shuffled, 0)
    }
    setQuizOpen(true)
  }, [ageGroup])

  const handleReset = useCallback(() => {
    const allQ = getAllQuestions(ageGroup)
    clearSession()
    const shuffled = shuffle(allQ)
    setDeck(shuffled)
    setCurrentIndex(0)
    saveSession(shuffled, 0)
    setQuizOpen(true)
  }, [ageGroup])

  const handleNext = useCallback(() => {
    const next = currentIndex + 1
    if (next >= deck.length) {
      // Tüm sorular bitti — yeni karıştırılmış deste
      clearSession()
      setQuizOpen(false)
      return
    }
    setCurrentIndex(next)
    saveSession(deck, next)
  }, [currentIndex, deck])

  const handleClose = useCallback(() => {
    // Kapat ama ilerleyi kaydet
    if (deck.length > 0) saveSession(deck, currentIndex)
    setQuizOpen(false)
  }, [deck, currentIndex])

  const currentQ = deck[currentIndex] ?? null
  const totalQ = deck.length
  const remaining = totalQ - currentIndex

  const hasProgress = (() => {
    try {
      return localStorage.getItem(INDEX_KEY) !== null && parseInt(localStorage.getItem(INDEX_KEY)!, 10) > 0
    } catch { return false }
  })()

  return (
    <>
      <div className={styles.panel}>
        <h2 className={styles.title}>🎮 Oyunlar</h2>

        <div className={styles.profileCard}>
          <div className={styles.levelBadge}>{LEVEL_LABELS[level]}</div>
          <div className={styles.points}>⭐ {points} puan</div>
        </div>

        <div className={styles.gameCard} onClick={startOrResume}>
          <div className={styles.gameIcon}>🧠</div>
          <div className={styles.gameInfo}>
            <span className={styles.gameName}>Coğrafya Quizi</span>
            <span className={styles.gameDesc}>
              {hasProgress
                ? `Kaldığın yerden devam et! (${remaining} soru kaldı)`
                : 'Uçuş rotasını keşfet, soruları yanıtla!'}
            </span>
          </div>
          <div className={styles.gameArrow}>▶</div>
        </div>

        {hasProgress && (
          <button className={styles.resetBtn} onClick={handleReset}>
            🔀 Sıfırla ve Karıştır
          </button>
        )}

        <div className={`${styles.gameCard} ${styles.gameCardSoon}`}>
          <div className={styles.gameIcon}>🗺️</div>
          <div className={styles.gameInfo}>
            <span className={styles.gameName}>Harita Bulmacası</span>
            <span className={styles.gameDesc}>Yakında geliyor…</span>
          </div>
          <div className={styles.gameSoon}>Yakında</div>
        </div>

        <div className={`${styles.gameCard} ${styles.gameCardSoon}`}>
          <div className={styles.gameIcon}>🏆</div>
          <div className={styles.gameInfo}>
            <span className={styles.gameName}>Bayrak Yarışması</span>
            <span className={styles.gameDesc}>Yakında geliyor…</span>
          </div>
          <div className={styles.gameSoon}>Yakında</div>
        </div>
      </div>

      <AnimatePresence>
        {quizOpen && currentQ && (
          <QuizModal
            key={currentQ.id}
            question={currentQ}
            current={currentIndex + 1}
            total={totalQ}
            onClose={handleClose}
            onNext={handleNext}
          />
        )}
      </AnimatePresence>
    </>
  )
})
