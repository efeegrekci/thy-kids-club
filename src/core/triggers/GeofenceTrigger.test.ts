import { describe, it, expect, beforeEach } from 'vitest'
import { polygon as turfPolygon } from '@turf/helpers'
import { GeofenceTrigger } from './GeofenceTrigger'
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

describe('GeofenceTrigger', () => {
  let trigger: GeofenceTrigger

  beforeEach(() => {
    trigger = new GeofenceTrigger({
      id: 't1',
      countryCode: 'XX',
      countryName: 'Test',
      polygon: SQUARE,
    })
  })

  it('İlk evaluate event yaymaz (initial state)', () => {
    const event = trigger.evaluate(stateAt(45, 15)) // içeride
    expect(event).toBeNull()
  })

  it('outside → inside geçişi COUNTRY_ENTERED yayar', () => {
    trigger.evaluate(stateAt(0, 0))            // outside, kayıt
    const event = trigger.evaluate(stateAt(45, 15)) // inside, transition
    expect(event).not.toBeNull()
    expect(event?.type).toBe('COUNTRY_ENTERED')
    if (event && event.type === 'COUNTRY_ENTERED') {
      expect(event.countryCode).toBe('XX')
    }
  })

  it('inside iken inside kalmak event yaymaz', () => {
    trigger.evaluate(stateAt(45, 15)) // initial: inside
    const event = trigger.evaluate(stateAt(46, 16)) // hala inside
    expect(event).toBeNull()
  })

  it('inside → outside geçişi varsayılan olarak event yaymaz', () => {
    trigger.evaluate(stateAt(45, 15))  // initial: inside
    const event = trigger.evaluate(stateAt(0, 0)) // outside
    expect(event).toBeNull()
  })

  it('emitExitEvent: true ise inside → outside COUNTRY_EXITED yayar', () => {
    const t = new GeofenceTrigger({
      id: 't2',
      countryCode: 'XX',
      countryName: 'Test',
      polygon: SQUARE,
      emitExitEvent: true,
    })
    t.evaluate(stateAt(45, 15))           // initial inside
    const event = t.evaluate(stateAt(0, 0))
    expect(event?.type).toBe('COUNTRY_EXITED')
  })

  it('reset() membership durumunu sıfırlar', () => {
    trigger.evaluate(stateAt(45, 15))  // initial inside
    trigger.reset()
    const event = trigger.evaluate(stateAt(45, 15)) // inside ama yeni initial
    expect(event).toBeNull()
  })
})
