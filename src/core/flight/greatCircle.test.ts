import { describe, it, expect } from 'vitest'
import { GreatCircleRoute } from './greatCircle'
import { FLIGHT_ORIGIN, FLIGHT_DESTINATION } from '@shared/constants'

describe('GreatCircleRoute', () => {
  const ist = { lat: FLIGHT_ORIGIN.lat, lng: FLIGHT_ORIGIN.lng }
  const cdg = { lat: FLIGHT_DESTINATION.lat, lng: FLIGHT_DESTINATION.lng }

  it('İST→CDG total mesafesi yaklaşık 2200 km', () => {
    const route = new GreatCircleRoute(ist, cdg)
    const total = route.getTotalDistanceKm()
    // Gerçek great-circle ~ 2240 km
    expect(total).toBeGreaterThan(2100)
    expect(total).toBeLessThan(2350)
  })

  it('t=0 başlangıç noktasına çok yakın', () => {
    const route = new GreatCircleRoute(ist, cdg)
    const sample = route.sampleAt(0)
    expect(sample.lat).toBeCloseTo(ist.lat, 1)
    expect(sample.lng).toBeCloseTo(ist.lng, 1)
    expect(sample.distanceTraveledKm).toBeCloseTo(0, 0)
  })

  it('t=1 hedefe çok yakın', () => {
    const route = new GreatCircleRoute(ist, cdg)
    const sample = route.sampleAt(1)
    expect(sample.lat).toBeCloseTo(cdg.lat, 0)
    expect(sample.lng).toBeCloseTo(cdg.lng, 0)
    expect(sample.distanceRemainingKm).toBeCloseTo(0, 0)
  })

  it('t=0.5 yaklaşık ortada (mesafe yarısı)', () => {
    const route = new GreatCircleRoute(ist, cdg)
    const sample = route.sampleAt(0.5)
    const total = route.getTotalDistanceKm()
    expect(sample.distanceTraveledKm).toBeCloseTo(total / 2, 0)
  })

  it('bearing 0-360 aralığında ve İST→CDG için kuzeybatı yönü (270-360)', () => {
    const route = new GreatCircleRoute(ist, cdg)
    const sample = route.sampleAt(0)
    expect(sample.bearing).toBeGreaterThanOrEqual(0)
    expect(sample.bearing).toBeLessThanOrEqual(360)
    // İstanbul'dan Paris'e yön kuzeybatı (~290-300 derece civarı)
    expect(sample.bearing).toBeGreaterThan(270)
    expect(sample.bearing).toBeLessThan(360)
  })

  it('t<0 ve t>1 değerleri clamp edilir', () => {
    const route = new GreatCircleRoute(ist, cdg)
    const before = route.sampleAt(-0.5)
    const after = route.sampleAt(1.5)
    expect(before.distanceTraveledKm).toBeCloseTo(0, 0)
    expect(after.distanceRemainingKm).toBeCloseTo(0, 0)
  })
})
