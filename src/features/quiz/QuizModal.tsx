import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuizStore } from './quizStore'
import { usePassportStore } from '@features/passport/passportStore'
import type { LoadedQuestion } from './quizLoader'
import styles from './QuizModal.module.css'

const QUIZ_POINTS = 25

const AUTO_ADVANCE_MS = 2200

interface QuizModalProps {
  question: LoadedQuestion
  onClose: () => void
  onNext?: () => void
  /** Kaçıncı soru / toplam */
  current?: number
  total?: number
}

/**
 * Tek soru quiz modalı — 4 seçenekli, doğru cevapta konfeti benzeri feedback,
 * yanlışta nazik açıklama.
 */
export function QuizModal({ question, onClose, onNext, current, total }: QuizModalProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const [countdown, setCountdown] = useState<number | null>(null)
  const timerRef = useRef<number | null>(null)
  const addPoints = usePassportStore(s => s.addPoints)
  const earnBadge = usePassportStore(s => s.earnBadge)
  const totalCorrect = useQuizStore(s => s.streakCount)

  const answered = selected !== null
  const isCorrect = selected === question.correctIndex

  // Soru değişince sıfırla
  useEffect(() => {
    setSelected(null)
    setCountdown(null)
    if (timerRef.current) clearInterval(timerRef.current)
  }, [question.id])

  // Cevap verildikten sonra otomatik geçiş
  useEffect(() => {
    if (!answered || !onNext) return
    let remaining = AUTO_ADVANCE_MS
    setCountdown(remaining)
    timerRef.current = window.setInterval(() => {
      remaining -= 100
      setCountdown(remaining)
      if (remaining <= 0) {
        clearInterval(timerRef.current!)
        onNext()
      }
    }, 100)
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [answered]) // eslint-disable-line react-hooks/exhaustive-deps

  function handleSelect(idx: number) {
    if (answered) return
    setSelected(idx)
    if (idx === question.correctIndex) {
      addPoints(QUIZ_POINTS)
      // İlk doğru cevap rozeti
      earnBadge({
        id: 'first-correct',
        nameKey: 'badge.firstCorrect',
        descriptionKey: 'badge.firstCorrect.desc',
        iconEmoji: '🎯',
      })
      // 5 doğru streak rozeti
      if (totalCorrect + 1 >= 5) {
        earnBadge({
          id: 'quiz-streak-5',
          nameKey: 'badge.quizStreak5',
          descriptionKey: 'badge.quizStreak5.desc',
          iconEmoji: '🏆',
        })
      }
    }
  }

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <motion.div
        className={styles.modal}
        initial={{ scale: 0.85, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 20 }}
        transition={{ type: 'spring', damping: 20, stiffness: 260 }}
      >
        <button className={styles.closeBtn} onClick={onClose} aria-label="Kapat">✕</button>

        <h2 className={styles.question}>{question.text}</h2>

        <div className={styles.options}>
          {question.options.map((opt, idx) => {
            let state: 'default' | 'correct' | 'wrong' | 'missed' = 'default'
            if (answered) {
              if (idx === question.correctIndex) state = 'correct'
              else if (idx === selected) state = 'wrong'
              else state = 'missed'
            }
            return (
              <button
                key={idx}
                className={`${styles.option} ${styles[`option_${state}`]}`}
                onClick={() => handleSelect(idx)}
                disabled={answered}
              >
                <span className={styles.optionLetter}>{String.fromCharCode(65 + idx)}</span>
                <span className={styles.optionText}>{opt}</span>
                {answered && idx === question.correctIndex && <span className={styles.optionCheck}>✓</span>}
                {answered && idx === selected && idx !== question.correctIndex && <span className={styles.optionX}>✕</span>}
              </button>
            )
          })}
        </div>

        <AnimatePresence>
          {answered && (
            <motion.div
              key="feedback"
              className={`${styles.feedback} ${isCorrect ? styles.feedbackCorrect : styles.feedbackWrong}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {isCorrect ? (
                <>
                  <span className={styles.feedbackIcon}>🎉</span>
                  <span>Harika! +{QUIZ_POINTS} puan kazandın!</span>
                </>
              ) : (
                <>
                  <span className={styles.feedbackIcon}>💡</span>
                  <span>{question.explanation}</span>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {answered && (
          <div className={styles.actions}>
            {onNext && countdown !== null && (
              <div className={styles.autoAdvance}>
                <div
                  className={styles.autoAdvanceBar}
                  style={{ width: `${(countdown / AUTO_ADVANCE_MS) * 100}%` }}
                />
                <button className={styles.nextBtn} onClick={() => { clearInterval(timerRef.current!); onNext() }}>
                  Sonraki Soru →
                </button>
              </div>
            )}
            <button className={styles.closeActionBtn} onClick={onClose}>
              {onNext ? 'Bitir' : 'Kapat'}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  )
}
