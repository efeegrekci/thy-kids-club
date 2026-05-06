import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FLIGHT_NUMBER } from '@shared/constants'
import { usePassportStore } from '@features/passport/passportStore'
import { useRouteStore } from '@core/flight/routeStore'
import { RoutePicker } from '@features/map/RoutePicker'
import thyLogoImg from '@assets/images/thy-logo.png'
import mascotImg from '@assets/images/mascot-captain.png'
import styles from './TopBar.module.css'

/**
 * Üst bar — uçuş numarası, rota ve puan.
 * Rota bilgisi artık routeStore'dan geliyor (dinamik).
 * Rota değiştirme butonu RoutePicker modalını açar.
 */
export function TopBar() {
  const { t } = useTranslation()
  const points = usePassportStore(s => s.points)
  const origin = useRouteStore(s => s.origin)
  const destination = useRouteStore(s => s.destination)
  const [routePickerOpen, setRoutePickerOpen] = useState(false)

  return (
    <>
      <header className={styles.topBar}>
        <div className={styles.left}>
          <div className={styles.logo}>
            <img src={thyLogoImg} className={styles.logoMark} alt="" draggable={false} />
            <div className={styles.logoText}>
              <span className={styles.logoBrand}>TURKISH AIRLINES</span>
              <span className={styles.logoSub}>KIDS CLUB</span>
            </div>
          </div>
        </div>

        <div className={styles.center}>
          <div className={styles.flightNo}>{FLIGHT_NUMBER}</div>
          <button
            className={styles.routeBtn}
            onClick={() => setRoutePickerOpen(true)}
            title="Rotayı değiştir"
            aria-label="Rotayı değiştir"
          >
            {origin.iata} → {destination.iata} ✎
          </button>
        </div>

        <div className={styles.right}>
          <div className={styles.profile}>
            <img src={mascotImg} className={styles.avatar} alt="" aria-hidden draggable={false} />
            <div className={styles.profileText}>
              <span className={styles.greeting}>{t('hud.hiExplorer')}</span>
              <span className={styles.points}>⭐ {points} pts</span>
            </div>
          </div>
        </div>
      </header>

      {routePickerOpen && (
        <RoutePicker onClose={() => setRoutePickerOpen(false)} />
      )}
    </>
  )
}
