import { useState } from 'react'
import { useRouteStore } from '@core/flight/routeStore'
import { AIRPORTS, type Airport } from '@content/airports/airports'
import styles from './RoutePicker.module.css'

interface RoutePickerProps {
  onClose: () => void
}

/**
 * Rota seçim modalı — origin + destination dropdown.
 * Onay verildiğinde routeStore.setRoute() çağrılır, harita remount olur.
 */
export function RoutePicker({ onClose }: RoutePickerProps) {
  const { origin, destination, setRoute } = useRouteStore()
  const [selectedOrigin, setSelectedOrigin] = useState<Airport>(origin)
  const [selectedDest, setSelectedDest] = useState<Airport>(destination)

  function handleApply() {
    if (selectedOrigin.iata === selectedDest.iata) return
    setRoute(selectedOrigin, selectedDest)
    onClose()
  }

  function handleSwap() {
    setSelectedOrigin(selectedDest)
    setSelectedDest(selectedOrigin)
  }

  const airportOptions = AIRPORTS.sort((a, b) =>
    a.country.localeCompare(b.country, 'tr') || a.city.localeCompare(b.city, 'tr')
  )

  const isSame = selectedOrigin.iata === selectedDest.iata
  const unchanged =
    selectedOrigin.iata === origin.iata && selectedDest.iata === destination.iata

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Rota Seç">
      <div className={styles.modal}>
        <button className={styles.close} onClick={onClose} aria-label="Kapat">✕</button>

        <h2 className={styles.title}>✈️ Rota Seç</h2>

        <div className={styles.row}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="rp-origin">🛫 Kalkış</label>
            <select
              id="rp-origin"
              className={styles.select}
              value={selectedOrigin.iata}
              onChange={e => {
                const ap = AIRPORTS.find(a => a.iata === e.target.value)
                if (ap) setSelectedOrigin(ap)
              }}
            >
              {airportOptions.map(ap => (
                <option key={ap.iata} value={ap.iata}>
                  {ap.iata} — {ap.city} ({ap.country})
                </option>
              ))}
            </select>
          </div>

          <button
            className={styles.swap}
            onClick={handleSwap}
            aria-label="Rota yönünü değiştir"
            title="Rotayı ters çevir"
          >
            ⇄
          </button>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="rp-dest">🛬 Varış</label>
            <select
              id="rp-dest"
              className={styles.select}
              value={selectedDest.iata}
              onChange={e => {
                const ap = AIRPORTS.find(a => a.iata === e.target.value)
                if (ap) setSelectedDest(ap)
              }}
            >
              {airportOptions.map(ap => (
                <option key={ap.iata} value={ap.iata}>
                  {ap.iata} — {ap.city} ({ap.country})
                </option>
              ))}
            </select>
          </div>
        </div>

        {isSame && (
          <p className={styles.warning}>⚠️ Kalkış ve varış aynı olamaz!</p>
        )}

        <div className={styles.actions}>
          <button className={styles.cancel} onClick={onClose}>İptal</button>
          <button
            className={styles.apply}
            onClick={handleApply}
            disabled={isSame || unchanged}
          >
            Uçuşu Başlat 🚀
          </button>
        </div>
      </div>
    </div>
  )
}
