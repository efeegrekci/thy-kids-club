import type { FlightDataSource, FlightState } from './types'
import { MockFlightAdapter } from './MockFlightAdapter'
import { useFlightStore } from './flightStore'
import { MOCK_FLIGHT_DURATION_SECONDS } from '@shared/constants'
import type { Airport } from '@content/airports/airports'

/**
 * Aktif uçuş veri kaynağını yöneten singleton servis.
 *
 * Why singleton: Tek bir adapter instance'ı tüm uygulama yaşam döngüsünde paylaşılır.
 * Birden fazla MockFlightAdapter olsaydı paralel timer'lar çalışırdı.
 *
 * Adapter swap: `setSource(new IFEFlightAdapter())` ile prodüksiyona geçilir,
 * uygulamanın geri kalanı bunu fark etmez.
 */
class FlightService {
  private source: FlightDataSource | null = null
  private unsubscribeFromSource: (() => void) | null = null

  setSource(source: FlightDataSource): void {
    this.unsubscribeFromSource?.()
    this.source?.stop()
    this.source = source
    this.unsubscribeFromSource = source.subscribe(state => this.handleState(state))
  }

  start(): void {
    this.source?.start()
  }

  stop(): void {
    this.source?.stop()
  }

  setSpeedMultiplier(multiplier: number): void {
    this.source?.setSpeedMultiplier(multiplier)
    useFlightStore.getState().setSpeedMultiplier(multiplier)
  }

  dispose(): void {
    this.unsubscribeFromSource?.()
    this.source?.stop()
    this.source = null
    this.unsubscribeFromSource = null
  }

  private handleState(state: FlightState): void {
    useFlightStore.getState().setState(state)
  }
}

export const flightService = new FlightService()

export function initializeMockFlight(origin: Airport, destination: Airport): void {
  flightService.setSource(
    new MockFlightAdapter({
      origin: { lat: origin.lat, lng: origin.lng },
      destination: { lat: destination.lat, lng: destination.lng },
      durationSeconds: MOCK_FLIGHT_DURATION_SECONDS,
    })
  )
}
