import { describe, it, expect, beforeEach, vi } from 'vitest'
import { polygon as turfPolygon } from '@turf/helpers'
import { TriggerEngine } from './triggerEngine'
import { GeofenceTrigger } from './GeofenceTrigger'
import { eventBus } from '@core/events/eventBus'
import type { FlightState } from '@core/flight/types'
import { INITIAL_FLIGHT_STATE } from '@core/flight/types'

const SQUARE = turfPolygon([
  [
    [10, 40],
    [20, 40],
    [20, 50],
    [10, 50],
    [10, 40],
  ],
])

function stateAt(lat: number, lng: number): FlightState {
  return { ...INITIAL_FLIGHT_STATE, lat, lng }
}

describe('TriggerEngine', () => {
  let engine: TriggerEngine

  beforeEach(() => {
    engine = new TriggerEngine()
    eventBus.clear()
  })

  it('register/unregister tetikleyici sayısını günceller', () => {
    const t = new GeofenceTrigger({
      id: 'a',
      countryCode: 'A',
      countryName: 'A',
      polygon: SQUARE,
    })
    const unregister = engine.register(t)
    expect(engine.size()).toBe(1)
    unregister()
    expect(engine.size()).toBe(0)
  })

  it('aynı id ile iki kez kayıt hata atar', () => {
    const t1 = new GeofenceTrigger({ id: 'a', countryCode: 'A', countryName: 'A', polygon: SQUARE })
    const t2 = new GeofenceTrigger({ id: 'a', countryCode: 'B', countryName: 'B', polygon: SQUARE })
    engine.register(t1)
    expect(() => engine.register(t2)).toThrow()
  })

  it('eşleşen tetikleyici eventBus\'a yayılır', () => {
    const t = new GeofenceTrigger({
      id: 'a',
      countryCode: 'A',
      countryName: 'A',
      polygon: SQUARE,
    })
    engine.register(t)

    const handler = vi.fn()
    eventBus.on('COUNTRY_ENTERED', handler)

    engine.evaluate(stateAt(0, 0))    // initial outside
    engine.evaluate(stateAt(45, 15))  // transition inside

    expect(handler).toHaveBeenCalledOnce()
  })

  it('cooldown içinde tekrar fire etmez', () => {
    vi.useFakeTimers()
    const t = new GeofenceTrigger({
      id: 'a',
      countryCode: 'A',
      countryName: 'A',
      polygon: SQUARE,
      emitExitEvent: true,
    })
    // Cooldown'u sadece engine seviyesinde test edelim — manuel cooldownMs
    const cooldownT = new GeofenceTrigger({
      id: 'a-cool',
      countryCode: 'A',
      countryName: 'A',
      polygon: SQUARE,
      cooldownMs: 5000,
      emitExitEvent: true,
    })
    engine.register(cooldownT)

    const handler = vi.fn()
    eventBus.on('COUNTRY_ENTERED', handler)
    eventBus.on('COUNTRY_EXITED', handler)

    engine.evaluate(stateAt(0, 0))    // initial outside
    engine.evaluate(stateAt(45, 15))  // entered → fire (handler 1)
    engine.evaluate(stateAt(0, 0))    // exited → cooldown engelliyor (handler hala 1)

    expect(handler).toHaveBeenCalledTimes(1)

    vi.advanceTimersByTime(6000)
    engine.evaluate(stateAt(45, 15))  // entered tekrar (handler 2)
    expect(handler).toHaveBeenCalledTimes(2)

    vi.useRealTimers()
    void t
  })
})
