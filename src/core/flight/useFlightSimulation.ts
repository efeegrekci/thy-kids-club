import { useEffect } from 'react'
import { flightService, initializeMockFlight } from './flightService'
import { useRouteStore } from './routeStore'

/**
 * Uçuş simülasyonunu mount sırasında başlatır, unmount'ta durdurur.
 * routeKey değiştiğinde (rota seçimi) simülasyonu yeni origin/destination ile yeniden başlatır.
 */
export function useFlightSimulation(): void {
  const origin = useRouteStore(s => s.origin)
  const destination = useRouteStore(s => s.destination)
  const routeKey = useRouteStore(s => s.routeKey)

  useEffect(() => {
    initializeMockFlight(origin, destination)
    flightService.start()

    return () => {
      flightService.dispose()
    }
    // routeKey bağımlılığı: rota değişince simülatör sıfırlanır
  }, [routeKey]) // eslint-disable-line react-hooks/exhaustive-deps
}
