import { useTranslation } from 'react-i18next'
import { useFlightStore } from '@core/flight/flightStore'
import planeImg from '@assets/images/thy-plane.png'
import mascotImg from '@assets/images/mascot-captain.png'
import styles from './BottomBar.module.css'

/**
 * Resimdeki alt HUD: Journey Progress + Time + Distance + Altitude.
 * Veriler doğrudan flightStore'dan geliyor — uçuş motoruna canlı bağlı.
 */
export function BottomBar() {
  const { t, i18n } = useTranslation()
  const locale = i18n.language === 'en' ? 'en-US' : 'tr-TR'
  const state = useFlightStore(s => s.state)

  const progressPct = (state.progress * 100).toFixed(0)
  const altitudeMeters = Math.round(state.altitudeFt * 0.3048)
  const distanceLeft = Math.round(state.distanceRemainingKm)
  const hours = Math.floor(state.timeRemainingSeconds / 3600)
  const minutes = Math.floor((state.timeRemainingSeconds % 3600) / 60)
  const timeText = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`

  return (
    <footer className={styles.bottomBar}>
      <div className={styles.progressBlock}>
        <img src={mascotImg} className={styles.mascot} alt="" aria-hidden draggable={false} />
        <div className={styles.progressContent}>
          <div className={styles.progressLabel}>{t('hud.journeyProgress')}</div>
          <div className={styles.progressValue}>%{progressPct}</div>
          <div className={styles.progressBarTrack}>
            <div
              className={styles.progressBarFill}
              style={{ width: `${progressPct}%` }}
            />
            <img
              src={planeImg}
              className={styles.progressBarPlane}
              style={{ left: `${progressPct}%` }}
              alt=""
              aria-hidden="true"
              draggable={false}
            />
          </div>
          <div className={styles.progressEncourage}>{t('hud.encourage')}</div>
        </div>
      </div>

      <Stat
        icon="🕐"
        label={t('hud.timeRemaining')}
        value={timeText}
        sub={t('hud.approaching')}
        iconClass={styles.statIconOrange}
      />
      <Stat
        icon="📍"
        label={t('hud.distanceLeft')}
        value={`${distanceLeft.toLocaleString(locale)} km`}
        sub={t('hud.lotsOfAdventure')}
        iconClass={styles.statIconPink}
      />
      <Stat
        icon="☁️"
        label={t('hud.altitude')}
        value={`${altitudeMeters.toLocaleString(locale)} m`}
        sub={t('hud.flyingHigh')}
        iconClass={styles.statIconBlue}
      />
    </footer>
  )
}

interface StatProps {
  icon: string
  label: string
  value: string
  sub: string
  iconClass: string
}

function Stat({ icon, label, value, sub, iconClass }: StatProps) {
  return (
    <div className={styles.stat}>
      <span className={`${styles.statIcon} ${iconClass}`} aria-hidden>{icon}</span>
      <div className={styles.statBody}>
        <div className={styles.statLabel}>{label}</div>
        <div className={styles.statValue}>{value}</div>
        <div className={styles.statSub}>{sub}</div>
      </div>
    </div>
  )
}
