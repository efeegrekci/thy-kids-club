import { describe, it, expect } from 'vitest'
import booleanPointInPolygon from '@turf/boolean-point-in-polygon'
import { point } from '@turf/helpers'
import { COUNTRY_GEOFENCES } from './countryGeofences'
import { activeFlightRoute } from '@core/flight/route'

/**
 * Bu testler "uçak rotası beklenen ülkelerden geçiyor mu" sorusunu doğrular.
 * Poligonlar el yazımı; rota geçiş sırası bozulursa test düşer ve poligon revize edilir.
 */
describe('country geofences - route validation', () => {
  it('İST koordinatı sadece TR poligonunda', () => {
    const ist = point([28.7519, 41.2753])
    const matches = COUNTRY_GEOFENCES.filter(g => booleanPointInPolygon(ist, g.polygon))
    expect(matches.map(m => m.code)).toEqual(['TR'])
  })

  it('CDG koordinatı sadece FR poligonunda', () => {
    const cdg = point([2.5479, 49.0097])
    const matches = COUNTRY_GEOFENCES.filter(g => booleanPointInPolygon(cdg, g.polygon))
    expect(matches.map(m => m.code)).toEqual(['FR'])
  })

  it('İST→CDG rotası beklenen ülke sırasından geçer', () => {
    // Rotayı 200 örnekte tara, ardışık unique ülke sırasını topla
    const visited: string[] = []
    for (let i = 0; i <= 200; i++) {
      const t = i / 200
      const sample = activeFlightRoute.sampleAt(t)
      const here = point([sample.lng, sample.lat])
      const country = COUNTRY_GEOFENCES.find(g => booleanPointInPolygon(here, g.polygon))
      const code = country?.code ?? '∅' // ülke dışı (deniz/uluslararası bölge)
      if (visited.length === 0 || visited[visited.length - 1] !== code) {
        visited.push(code)
      }
    }

    // ∅ (uluslararası/deniz/dağ köşesi) bölgelerini filtrele, sadece ülkeleri gör
    const visitedCountries = visited.filter(c => c !== '∅')

    // Beklenen sıra: TR, BG, RS, (HR opsiyonel), AT, DE veya direkt FR, FR
    // Rotanın HR'yi grazing geçmesi muhtemel; DE'yi atlayıp direkt FR'ye geçebilir.
    expect(visitedCountries[0]).toBe('TR')
    expect(visitedCountries).toContain('BG')
    expect(visitedCountries).toContain('RS')
    expect(visitedCountries).toContain('FR')
    expect(visitedCountries[visitedCountries.length - 1]).toBe('FR')

    // BG, TR'den sonra gelmeli; FR son ülke olmalı
    const trIdx = visitedCountries.indexOf('TR')
    const bgIdx = visitedCountries.indexOf('BG')
    const rsIdx = visitedCountries.indexOf('RS')
    const frIdx = visitedCountries.indexOf('FR')
    expect(trIdx).toBeLessThan(bgIdx)
    expect(bgIdx).toBeLessThan(rsIdx)
    expect(rsIdx).toBeLessThan(frIdx)
  })

  it('hiçbir ülke poligonu kendi içinde başka ülkeyi tamamen kapsamıyor', () => {
    // Ülke merkezleri (capital koordinatları, kabaca) — kendi ülkelerinde olmalı, başkasında değil
    const capitals: Record<string, [number, number]> = {
      TR: [28.97, 41.01], // İstanbul
      BG: [23.32, 42.7],  // Sofya
      RS: [20.46, 44.82], // Belgrad
      HR: [15.97, 45.81], // Zagreb
      AT: [16.37, 48.21], // Viyana
      DE: [13.41, 52.52], // Berlin
      FR: [2.35, 48.85],  // Paris
    }

    for (const [code, [lng, lat]] of Object.entries(capitals)) {
      const matches = COUNTRY_GEOFENCES.filter(g =>
        booleanPointInPolygon(point([lng, lat]), g.polygon)
      ).map(g => g.code)
      expect(matches, `${code} başkenti birden fazla poligonda olmamalı`).toEqual([code])
    }
  })
})
