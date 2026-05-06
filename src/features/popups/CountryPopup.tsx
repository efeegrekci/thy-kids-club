import { motion, AnimatePresence } from 'framer-motion'
import styles from './CountryPopup.module.css'

interface CountryPopupProps {
  visible: boolean
  title: string
  body: string
  emoji: string
  current: number
  total: number
  /** true = proximity ile otomatik açıldı → keşif sayacı göster */
  isDiscovery?: boolean
  onClose?: () => void
}

/**
 * Resimdeki sol-orta popup kartı.
 *
 * Şu an placeholder içerikle çalışıyor; Faz 5'te ülke geçişi tetikleyicisine bağlanıp
 * `popupStore.activePopup` değişimine göre dinamik içerik gösterecek.
 *
 * Layout: dış konteyner flex-center yapar (translate kullanmadan dikey ortalama),
 * iç motion.aside framer-motion transform'larını kullanabilsin.
 */
export function CountryPopup({
  visible,
  title,
  body,
  emoji,
  current,
  total,
  isDiscovery = false,
  onClose,
}: CountryPopupProps) {
  return (
    <div className={styles.popupContainer}>
      <AnimatePresence>
        {visible && (
          <motion.aside
            className={styles.popup}
            initial={{ opacity: 0, scale: 0.7, x: -60, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.75, x: -50 }}
            transition={{ type: 'spring', damping: 10, stiffness: 280 }}
            onClick={onClose}
            role="dialog"
            aria-label={title}
          >
            <div className={styles.illustration}>
              <span className={styles.illustrationEmoji}>{emoji}</span>
            </div>
            <div className={styles.body}>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.text}>{body}</p>
              <div className={styles.footer}>
                {isDiscovery && current > 0 ? (
                  <>
                    <span className={styles.counter}>{current} / {total} keşif</span>
                    <span className={styles.star} aria-hidden>⭐</span>
                  </>
                ) : (
                  <>
                    <span className={styles.counter}>🗺️ keşfet</span>
                    <span className={styles.star} aria-hidden>🌍</span>
                  </>
                )}
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  )
}
