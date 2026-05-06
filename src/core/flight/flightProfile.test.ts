import { describe, it, expect } from 'vitest'
import { altitudeAt, speedAt } from './flightProfile'

describe('flightProfile', () => {
  it('kalkış ve iniş anında irtifa 0', () => {
    expect(altitudeAt(0)).toBe(0)
    expect(altitudeAt(1)).toBe(0)
  })

  it('seyir aşamasında irtifa cruise seviyesine ulaşır', () => {
    expect(altitudeAt(0.5)).toBe(38_000)
    expect(altitudeAt(0.7)).toBe(38_000)
  })

  it('tırmanış sırasında irtifa monotonik artar', () => {
    const a = altitudeAt(0.05)
    const b = altitudeAt(0.10)
    const c = altitudeAt(0.14)
    expect(a).toBeLessThan(b)
    expect(b).toBeLessThan(c)
  })

  it('alçalma sırasında irtifa monotonik azalır', () => {
    const a = altitudeAt(0.86)
    const b = altitudeAt(0.92)
    const c = altitudeAt(0.99)
    expect(a).toBeGreaterThan(b)
    expect(b).toBeGreaterThan(c)
  })

  it('hız: kalkışta 0, seyirde cruise', () => {
    expect(speedAt(0)).toBe(0)
    expect(speedAt(0.5)).toBe(460)
    expect(speedAt(1)).toBe(0)
  })
})
