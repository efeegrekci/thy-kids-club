import { useFlightStore } from '@core/flight/flightStore'
import { flightService } from '@core/flight/flightService'
import { useRouteStore } from '@core/flight/routeStore'
import { FLIGHT_NUMBER } from '@shared/constants'
import styles from './FlightDebugPanel.module.css'

/**
 * Geliştirme amaçlı uçuş durum paneli.
 * Faz 8'de gerçek HUD gelene kadar uçuş motorunun çalıştığını görselleştirir.
 */
export function FlightDebugPanel() {
  const state = useFlightStore(s => s.state)
  const speedMultiplier = useFlightStore(s => s.speedMultiplier)
  const origin = useRouteStore(s => s.origin)
  const destination = useRouteStore(s => s.destination)

  const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60)
    const s = Math.floor(seconds % 60)
    return `${m}d ${s.toString().padStart(2, '0')}sn`
  }

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.flightNo}>{FLIGHT_NUMBER}</span>
        <span className={styles.route}>
          {origin.iata} → {destination.iata}
        </span>
      </div>

      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${(state.progress * 100).toFixed(1)}%` }}
        />
      </div>
      <div className={styles.progressLabel}>
        İlerleme: %{(state.progress * 100).toFixed(1)}
      </div>

      <div className={styles.grid}>
        <Stat label="Konum" value={`${state.lat.toFixed(3)}, ${state.lng.toFixed(3)}`} />
        <Stat label="İrtifa" value={`${Math.round(state.altitudeFt).toLocaleString()} ft`} />
        <Stat label="Hız" value={`${Math.round(state.speedKnots)} kt`} />
        <Stat label="Yön" value={`${Math.round(state.bearing)}°`} />
        <Stat label="Alınan" value={`${Math.round(state.distanceTraveledKm)} km`} />
        <Stat label="Kalan" value={`${Math.round(state.distanceRemainingKm)} km`} />
        <Stat label="Süre" value={formatTime(state.timeRemainingSeconds)} />
        <Stat label="Aktif" value={state.isActive ? '✅' : '⏸'} />
      </div>

      <div className={styles.controls}>
        <span className={styles.speedLabel}>Hız: {speedMultiplier}x</span>
        {[1, 10, 50, 100].map(m => (
          <button
            key={m}
            className={`${styles.speedBtn} ${speedMultiplier === m ? styles.speedBtnActive : ''}`}
            onClick={() => flightService.setSpeedMultiplier(m)}
          >
            {m}x
          </button>
        ))}
      </div>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statLabel}>{label}</span>
      <span className={styles.statValue}>{value}</span>
    </div>
  )
}
