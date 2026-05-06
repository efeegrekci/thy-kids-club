import { memo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { usePassportStore } from './passportStore'
import styles from './PassportView.module.css'

type Tab = 'stamps' | 'badges'

const LEVEL_ICONS: Record<string, string> = {
  rookie: '🌱',
  pilot: '✈️',
  captain: '🎖️',
}

export const PassportView = memo(function PassportView() {
  const { t } = useTranslation()
  const [tab, setTab] = useState<Tab>('stamps')
  const points = usePassportStore(s => s.points)
  const level = usePassportStore(s => s.level)
  const badges = usePassportStore(s => s.badges)
  const stamps = usePassportStore(s => s.stamps)

  return (
    <div className={styles.wrapper}>
      {/* Profil kartı */}
      <div className={styles.profileCard}>
        <div className={styles.avatar}>{LEVEL_ICONS[level]}</div>
        <div className={styles.profileInfo}>
          <span className={styles.levelLabel}>{t(`passport.level.${level}`)}</span>
          <span className={styles.points}>⭐ {t('passport.points', { points })}</span>
        </div>
      </div>

      {/* Tab seçici */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${tab === 'stamps' ? styles.tabActive : ''}`}
          onClick={() => setTab('stamps')}
        >
          🗺️ {t('passport.stamps')}
        </button>
        <button
          className={`${styles.tab} ${tab === 'badges' ? styles.tabActive : ''}`}
          onClick={() => setTab('badges')}
        >
          🏅 {t('passport.badges')}
        </button>
      </div>

      {/* İçerik */}
      <div className={styles.content}>
        <AnimatePresence mode="wait">
          {tab === 'stamps' ? (
            <motion.div
              key="stamps"
              className={styles.grid}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              {stamps.length === 0 && (
                <p className={styles.empty}>Henüz ülke geçişi yok. Yolculuk başlıyor! ✈️</p>
              )}
              {stamps.map(stamp => (
                <StampCard key={stamp.countryCode} stamp={stamp} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="badges"
              className={styles.grid}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {badges.length === 0 && (
                <p className={styles.empty}>{t('passport.noBadges')}</p>
              )}
              {badges.map(badge => (
                <BadgeCard key={badge.id} badge={badge} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
})

// ─── Alt bileşenler ───────────────────────────────────────────────────────────

interface StampCardProps {
  stamp: { countryCode: string; countryName: string; stampedAt: number }
}

const StampCard = memo(function StampCard({ stamp }: StampCardProps) {
  const date = new Date(stamp.stampedAt)
  const dateStr = `${date.getDate().toString().padStart(2, '0')}.${(date.getMonth() + 1).toString().padStart(2, '0')}`
  return (
    <div className={styles.stampCard}>
      <div className={styles.stampInner}>
        <span className={styles.stampCountry}>{stamp.countryCode}</span>
        <span className={styles.stampDate}>{dateStr}</span>
      </div>
    </div>
  )
})

interface BadgeCardProps {
  badge: { id: string; nameKey: string; descriptionKey: string; iconEmoji: string }
}

const BadgeCard = memo(function BadgeCard({ badge }: BadgeCardProps) {
  const { t } = useTranslation()
  return (
    <div className={styles.badgeCard}>
      <span className={styles.badgeEmoji}>{badge.iconEmoji}</span>
      <span className={styles.badgeName}>{t(badge.nameKey, badge.nameKey)}</span>
      <span className={styles.badgeDesc}>{t(badge.descriptionKey, badge.descriptionKey)}</span>
    </div>
  )
})
