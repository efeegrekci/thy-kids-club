import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { MockFlightAdapter } from './MockFlightAdapter'
import { FLIGHT_ORIGIN, FLIGHT_DESTINATION } from '@shared/constants'
import type { FlightState } from './types'

const ORIGIN = { lat: FLIGHT_ORIGIN.lat, lng: FLIGHT_ORIGIN.lng }
const DEST = { lat: FLIGHT_DESTINATION.lat, lng: FLIGHT_DESTINATION.lng }

describe('MockFlightAdapter', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('subscribe çağrılınca mevcut state hemen yayınlanır', () => {
    const adapter = new MockFlightAdapter({
      origin: ORIGIN,
      destination: DEST,
      durationSeconds: 60,
      tickIntervalMs: 1000,
    })
    const cb = vi.fn()
    adapter.subscribe(cb)
    expect(cb).toHaveBeenCalledOnce()
    const state = cb.mock.calls[0][0] as FlightState
    expect(state.progress).toBe(0)
    expect(state.lat).toBeCloseTo(ORIGIN.lat, 1)
  })

  it('start() sonrası tick interval ile yayın yapar', () => {
    const adapter = new MockFlightAdapter({
      origin: ORIGIN,
      destination: DEST,
      durationSeconds: 60,
      tickIntervalMs: 1000,
    })
    const cb = vi.fn()
    adapter.subscribe(cb)
    cb.mockClear()
    adapter.start()
    vi.advanceTimersByTime(3000)
    // İlk anlık tick + 3 interval tick
    expect(cb.mock.calls.length).toBeGreaterThanOrEqual(3)
  })

  it('60 saniye sonra progress 1.0 olur ve isActive false', () => {
    const adapter = new MockFlightAdapter({
      origin: ORIGIN,
      destination: DEST,
      durationSeconds: 60,
      tickIntervalMs: 1000,
    })
    let lastState: FlightState | null = null
    adapter.subscribe(s => {
      lastState = s
    })
    adapter.start()
    vi.advanceTimersByTime(61_000)

    expect(lastState).not.toBeNull()
    expect(lastState!.progress).toBe(1)
    expect(lastState!.distanceRemainingKm).toBeCloseTo(0, 0)
    expect(lastState!.isActive).toBe(false)
  })

  it('setSpeedMultiplier 10x simülasyonu hızlandırır', () => {
    const adapter = new MockFlightAdapter({
      origin: ORIGIN,
      destination: DEST,
      durationSeconds: 60,
      tickIntervalMs: 1000,
    })
    let lastState: FlightState | null = null
    adapter.subscribe(s => {
      lastState = s
    })
    adapter.start()
    adapter.setSpeedMultiplier(10)
    // Gerçek 7 saniye = simüle 70 saniye → uçuş bitmiş olmalı
    vi.advanceTimersByTime(7000)
    expect(lastState!.progress).toBe(1)
  })

  it('unsubscribe sonrası callback çağrılmaz', () => {
    const adapter = new MockFlightAdapter({
      origin: ORIGIN,
      destination: DEST,
      durationSeconds: 60,
      tickIntervalMs: 1000,
    })
    const cb = vi.fn()
    const unsubscribe = adapter.subscribe(cb)
    cb.mockClear()
    unsubscribe()
    adapter.start()
    vi.advanceTimersByTime(3000)
    expect(cb).not.toHaveBeenCalled()
  })
})
