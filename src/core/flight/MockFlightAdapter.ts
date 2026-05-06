import type { FlightDataSource, FlightState } from './types'
import { GreatCircleRoute, type LatLng } from './greatCircle'
import { altitudeAt, speedAt } from './flightProfile'
import { FLIGHT_UPDATE_INTERVAL_MS } from '@shared/constants'

export interface MockFlightAdapterOptions {
  origin: LatLng
  destination: LatLng
  durationSeconds: number
  tickIntervalMs?: number
}

/**
 * Geliştirme amaçlı uçuş simülatörü.
 *
 * - Her tick'te elapsed/duration oranını hesaplar (speedMultiplier ile çarpılı)
 * - Great-circle rota üzerinde t pozisyonunu sample eder
 * - flightProfile ile irtifa/hız değerlerini ekler
 * - Subscriber'lara FlightState yayınlar
 *
 * Gerçek IFEFlightAdapter (uçak içi sistem API'si) bu interface'i aynı şekilde implement eder,
 * uygulamanın kalanı hangisinin çalıştığını bilmez.
 */
export class MockFlightAdapter implements FlightDataSource {
  private subscribers = new Set<(state: FlightState) => void>()
  private route: GreatCircleRoute
  private intervalId: number | null = null
  private startedAt: number | null = null
  private elapsedAtPause = 0          // duraklatıldığında biriken simüle süre (ms)
  private speedMultiplier = 1
  private readonly tickIntervalMs: number

  constructor(private opts: MockFlightAdapterOptions) {
    this.route = new GreatCircleRoute(opts.origin, opts.destination)
    this.tickIntervalMs = opts.tickIntervalMs ?? FLIGHT_UPDATE_INTERVAL_MS
  }

  subscribe(callback: (state: FlightState) => void): () => void {
    this.subscribers.add(callback)
    // Hemen mevcut durumu yayınla — yeni abone "boş" göremesin
    callback(this.computeState())
    return () => {
      this.subscribers.delete(callback)
    }
  }

  start(): void {
    if (this.intervalId !== null) return
    this.startedAt = Date.now()
    this.tick()
    this.intervalId = window.setInterval(() => this.tick(), this.tickIntervalMs)
  }

  stop(): void {
    if (this.intervalId === null) return
    window.clearInterval(this.intervalId)
    this.intervalId = null
    // Şu ana kadar geçen simüle süreyi biriktir
    if (this.startedAt !== null) {
      this.elapsedAtPause += (Date.now() - this.startedAt) * this.speedMultiplier
      this.startedAt = null
    }
  }

  setSpeedMultiplier(multiplier: number): void {
    if (multiplier <= 0) return
    // Mevcut elapsed'i koru, sonraki tick'lerde yeni hızla devam etsin
    if (this.startedAt !== null) {
      this.elapsedAtPause += (Date.now() - this.startedAt) * this.speedMultiplier
      this.startedAt = Date.now()
    }
    this.speedMultiplier = multiplier
  }

  private tick(): void {
    const state = this.computeState()
    this.subscribers.forEach(cb => cb(state))

    if (state.progress >= 1) {
      this.stop()
    }
  }

  private getSimulatedElapsedMs(): number {
    if (this.startedAt === null) return this.elapsedAtPause
    return this.elapsedAtPause + (Date.now() - this.startedAt) * this.speedMultiplier
  }

  private computeState(): FlightState {
    const totalMs = this.opts.durationSeconds * 1000
    const elapsed = this.getSimulatedElapsedMs()
    const t = Math.min(1, elapsed / totalMs)

    const sample = this.route.sampleAt(t)
    const altitude = altitudeAt(t)
    const speed = speedAt(t)

    const timeRemainingSeconds = Math.max(0, (totalMs - elapsed) / 1000)

    return {
      lat: sample.lat,
      lng: sample.lng,
      altitudeFt: altitude,
      bearing: sample.bearing,
      speedKnots: speed,
      distanceTraveledKm: sample.distanceTraveledKm,
      distanceRemainingKm: sample.distanceRemainingKm,
      timeRemainingSeconds,
      progress: t,
      isActive: this.intervalId !== null && t < 1,
    }
  }
}
