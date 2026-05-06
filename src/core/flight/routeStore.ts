import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { GreatCircleRoute } from './greatCircle'
import type { Airport } from '@content/airports/airports'
import { STORAGE_KEYS } from '@shared/constants'

interface RouteState {
  origin: Airport
  destination: Airport
  /** Her rota değişiminde artar → MapView key'i olarak kullanılır, haritayı remount eder */
  routeKey: number

  setRoute: (origin: Airport, destination: Airport) => void
  swapRoute: () => void
}

// Varsayılan uçuş: IST → CDG
const DEFAULT_ORIGIN: Airport = {
  iata: 'IST', icao: 'LTFM', name: 'İstanbul Havalimanı', city: 'İstanbul',
  country: 'Türkiye', countryCode: 'TR', lat: 41.2753, lng: 28.7519,
}

const DEFAULT_DESTINATION: Airport = {
  iata: 'CDG', icao: 'LFPG', name: 'Paris Charles de Gaulle', city: 'Paris',
  country: 'Fransa', countryCode: 'FR', lat: 49.0097, lng: 2.5479,
}

/** Singleton rota örneği — harita ve simülatör bu referansı paylaşır. */
export let activeFlightRoute = new GreatCircleRoute(
  { lat: DEFAULT_ORIGIN.lat, lng: DEFAULT_ORIGIN.lng },
  { lat: DEFAULT_DESTINATION.lat, lng: DEFAULT_DESTINATION.lng },
)

export const useRouteStore = create<RouteState>()(
  persist(
    (set, get) => ({
      origin: DEFAULT_ORIGIN,
      destination: DEFAULT_DESTINATION,
      routeKey: 0,

      setRoute(origin, destination) {
        // Singleton'ı güncelle — tüm useEffect'ler remount üzerinden yeni referansı okur
        activeFlightRoute = new GreatCircleRoute(
          { lat: origin.lat, lng: origin.lng },
          { lat: destination.lat, lng: destination.lng },
        )
        set({ origin, destination, routeKey: get().routeKey + 1 })
      },

      swapRoute() {
        const { origin, destination } = get()
        get().setRoute(destination, origin)
      },
    }),
    {
      name: STORAGE_KEYS.ROUTE ?? 'thy-kids:route',
      // Sadece origin/destination persist ediliyor; routeKey her oturumda 0'dan başlasın
      partialize: state => ({ origin: state.origin, destination: state.destination }),
      onRehydrateStorage: () => state => {
        if (!state) return
        // Persist'ten gelen origin/destination ile singleton'ı güncelle
        activeFlightRoute = new GreatCircleRoute(
          { lat: state.origin.lat, lng: state.origin.lng },
          { lat: state.destination.lat, lng: state.destination.lng },
        )
      },
    }
  )
)
