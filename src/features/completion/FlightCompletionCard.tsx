import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePassportStore } from '@features/passport/passportStore'
import { useRouteStore } from '@core/flight/routeStore'
import { useFlightStore } from '@core/flight/flightStore'
import { FLIGHT_NUMBER } from '@shared/constants'
import thyLogoImg from '@assets/images/thy-logo.png'
import mascotImg from '@assets/images/mascot-captain.png'
import styles from './FlightCompletionCard.module.css'

const LEVEL_INFO: Record<string, { emoji: string; label: string }> = {
  rookie:  { emoji: '🐣', label: 'Çaylak Pilot' },
  pilot:   { emoji: '✈️', label: 'Pilot' },
  captain: { emoji: '🎖️', label: 'Kaptan' },
}

function formatDuration(totalKm: number): string {
  const totalMinutes = Math.round((totalKm / 900) * 60)
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  if (h === 0) return `${m} dakika`
  if (m === 0) return `${h} saat`
  return `${h} saat ${m} dakika`
}

function distanceFun(km: number): string {
  if (km > 2000) return 'Türkiye\'nin 3 katı! 🗺️'
  if (km > 1000) return 'Türkiye\'nin boyu kadar! 🇹🇷'
  if (km > 500)  return 'İstanbul\'dan Ankara 2 kez! 🏙️'
  return 'Hızlı bir yolculuk! 🚀'
}

function countriesFun(n: number): string {
  if (n === 0) return 'Seyahat başlıyor! 🌱'
  if (n === 1) return 'İlk keşif tamam! 🌟'
  if (n <= 3)  return 'Harika bir tur! 🗺️'
  return `Tam ${n} ülke — inanılmaz! 🌍`
}

function timeFun(dur: string): string {
  if (dur.includes('saat')) return 'Bir film izlenecek kadar! 🎬'
  return 'Kısa ama eğlenceliydi! ⚡'
}

interface Props {
  onClose: () => void
}

export function FlightCompletionCard({ onClose }: Props) {
  const [step, setStep]           = useState<'name' | 'card'>('name')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName]   = useState('')
  const [shareToast, setShareToast] = useState(false)

  const points  = usePassportStore(s => s.points)
  const level   = usePassportStore(s => s.level)
  const badges  = usePassportStore(s => s.badges)
  const stamps  = usePassportStore(s => s.stamps)
  const origin  = useRouteStore(s => s.origin)
  const dest    = useRouteStore(s => s.destination)
  const distKm  = Math.round(useFlightStore(s => s.state.distanceTraveledKm))

  const lvl           = LEVEL_INFO[level] ?? LEVEL_INFO.rookie
  const topBadge      = badges[badges.length - 1]
  const duration      = formatDuration(distKm || 2700)
  const today         = new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
  const countriesCount = stamps.length

  function handleShare() {
    setShareToast(true)
    setTimeout(() => setShareToast(false), 2500)
  }

  return (
    <div className={styles.overlay}>
      <AnimatePresence mode="wait">

        {/* ── ADIM 1: İSİM ── */}
        {step === 'name' && (
          <motion.div
            key="name"
            className={styles.nameModal}
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 22, stiffness: 260 }}
          >
            <div className={styles.nameMascot}>
              <img src={mascotImg} alt="" draggable={false} />
            </div>
            <h2 className={styles.nameTitle}>
              Tebrikler! {origin.city}'dan {dest.city}'e uçtun! 🎉
            </h2>
            <p className={styles.nameSubtitle}>
              Uçuş kartını oluşturalım, adını yaz:
            </p>
            <div className={styles.nameInputs}>
              <input
                className={styles.nameInput}
                type="text"
                placeholder="Adın"
                value={firstName}
                onChange={e => setFirstName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && firstName.trim() && setStep('card')}
                autoFocus
                maxLength={30}
              />
              <input
                className={styles.nameInput}
                type="text"
                placeholder="Soyadın (isteğe bağlı)"
                value={lastName}
                onChange={e => setLastName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && firstName.trim() && setStep('card')}
                maxLength={30}
              />
            </div>
            <button
              className={styles.nameBtn}
              onClick={() => setStep('card')}
              disabled={!firstName.trim()}
            >
              Kartımı Oluştur ✈️
            </button>
            <button className={styles.nameSkip} onClick={onClose}>
              Şimdi değil
            </button>
          </motion.div>
        )}

        {/* ── ADIM 2: KART ── */}
        {step === 'card' && (
          <motion.div
            key="card"
            className={styles.cardWrapper}
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: 'spring', damping: 22, stiffness: 260 }}
          >
            <div className={styles.card}>

              {/* Gökyüzü başlık */}
              <div className={styles.cardHeader}>
                <div className={styles.cardBrand}>
                  <img src={thyLogoImg} className={styles.cardLogo} alt="THY" draggable={false} />
                  <div className={styles.cardBrandText}>
                    <span className={styles.cardBrandName}>TURKISH AIRLINES</span>
                    <span className={styles.cardKids}>KIDS CLUB</span>
                  </div>
                </div>
                <div className={styles.cardPlane}>✈️</div>
                <div className={styles.cardTitle}>My Flight Adventure</div>
                <div className={styles.cardCompleted}>✅ Tamamlandı!</div>
                <div className={styles.cardPilotName}>
                  {firstName}{lastName ? ` ${lastName}` : ''}
                </div>
              </div>

              {/* Rota */}
              <div className={styles.cardRoute}>
                <div className={styles.cardRouteCity}>
                  <span className={styles.cardRouteName}>{origin.city}</span>
                  <span className={styles.cardRouteIata}>{origin.iata}</span>
                </div>
                <span className={styles.cardRouteArrow}>✈️</span>
                <div className={styles.cardRouteCity}>
                  <span className={styles.cardRouteName}>{dest.city}</span>
                  <span className={styles.cardRouteIata}>{dest.iata}</span>
                </div>
              </div>

              {/* Stat grid 2×2 */}
              <div className={styles.cardStats}>
                <div className={styles.statCard} style={{ background: '#fff8e1' }}>
                  <span className={styles.statIcon}>⏰</span>
                  <span className={styles.statValue}>{duration}</span>
                  <span className={styles.statLabel}>Uçuş Süresi</span>
                  <span className={styles.statFun}>{timeFun(duration)}</span>
                </div>

                <div className={styles.statCard} style={{ background: '#e8f5e9' }}>
                  <span className={styles.statIcon}>📏</span>
                  <span className={styles.statValue}>{distKm.toLocaleString('tr-TR')} km</span>
                  <span className={styles.statLabel}>Kat Edilen Yol</span>
                  <span className={styles.statFun}>{distanceFun(distKm)}</span>
                </div>

                <div className={styles.statCard} style={{ background: '#e3f2fd' }}>
                  <span className={styles.statIcon}>🌍</span>
                  <span className={styles.statValue}>{countriesCount} ülke</span>
                  <span className={styles.statLabel}>Keşfedilen</span>
                  <span className={styles.statFun}>{countriesFun(countriesCount)}</span>
                </div>

                <div className={styles.statCard} style={{ background: '#f3e5f5' }}>
                  <span className={styles.statIcon}>✈️</span>
                  <span className={styles.statValue}>{FLIGHT_NUMBER}</span>
                  <span className={styles.statLabel}>Uçuş Numarası</span>
                  <span className={styles.statFun}>{today}</span>
                </div>
              </div>

              {/* Puan & Seviye */}
              <div className={styles.cardPointsRow}>
                <div className={styles.cardPointsScore}>
                  <span className={styles.cardPointsBig}>⭐ {points} puan</span>
                  <span className={styles.cardPointsSub}>kazandın, aferin!</span>
                </div>
                <div className={styles.cardLevelBadge}>
                  <span className={styles.cardLevelEmoji}>{lvl.emoji}</span>
                  <span className={styles.cardLevelName}>{lvl.label}</span>
                </div>
              </div>

              {/* Rozet */}
              {topBadge ? (
                <div className={styles.cardBadge}>
                  <div className={styles.cardBadgeIcon}>{topBadge.iconEmoji}</div>
                  <div className={styles.cardBadgeText}>
                    <span className={styles.cardBadgeEarned}>KAZANILAN ROZET</span>
                    <span className={styles.cardBadgeName}>{topBadge.id.replace(/-/g, ' ')} 🏆</span>
                  </div>
                </div>
              ) : (
                <div className={styles.cardBadge}>
                  <div className={styles.cardBadgeIcon}>🎯</div>
                  <div className={styles.cardBadgeText}>
                    <span className={styles.cardBadgeEarned}>İLK ADIM</span>
                    <span className={styles.cardBadgeName}>Quiz oynayarak rozet kazan! 🌟</span>
                  </div>
                </div>
              )}

              <div className={styles.cardFooter}>
                Keep exploring the world! ❤️
              </div>
            </div>

            {/* Butonlar — kart dışı */}
            <div className={styles.actions}>
              <button className={styles.shareBtn} onClick={handleShare}>
                📧 E-Posta ile Paylaş
              </button>
              <button className={styles.closeBtn} onClick={onClose}>
                Kapat
              </button>
            </div>

            <AnimatePresence>
              {shareToast && (
                <motion.div
                  className={styles.toast}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  📬 Paylaşım özelliği yakında geliyor!
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  )
}
