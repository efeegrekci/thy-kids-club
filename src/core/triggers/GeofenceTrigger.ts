import booleanPointInPolygon from '@turf/boolean-point-in-polygon'
import { point } from '@turf/helpers'
import type { Feature, Polygon, MultiPolygon } from 'geojson'
import type { Trigger } from './types'
import type { FlightState } from '@core/flight/types'
import type { CountryEnteredEvent, CountryExitedEvent } from '@core/events/types'

export interface GeofenceTriggerOptions {
  id: string
  countryCode: string
  countryName: string
  polygon: Feature<Polygon | MultiPolygon>
  cooldownMs?: number
  emitExitEvent?: boolean
}

/**
 * Bir ülke poligonuna giriş/çıkış tetikleyicisi.
 *
 * Davranış:
 *  - İlk evaluate'da polygon membership kayıt edilir, event yayılmaz (initial state).
 *  - Sonraki evaluate'larda outside→inside geçişi → COUNTRY_ENTERED.
 *  - inside→outside geçişi → COUNTRY_EXITED (opsiyonel).
 *
 * Why initial-state-suppression: Uçak başlangıçta İstanbul'da (TR içinde). Ama "Türkiye'ye girdin"
 * popup'ı kalkış anında atılmamalı — kullanıcı zaten orada. Sadece transition'lar ilginç.
 */
export class GeofenceTrigger implements Trigger {
  readonly id: string
  readonly type = 'geofence' as const
  readonly cooldownMs: number

  private wasInside: boolean | null = null
  private readonly polygon: Feature<Polygon | MultiPolygon>
  private readonly countryCode: string
  private readonly countryName: string
  private readonly emitExitEvent: boolean

  constructor(opts: GeofenceTriggerOptions) {
    this.id = opts.id
    this.countryCode = opts.countryCode
    this.countryName = opts.countryName
    this.polygon = opts.polygon
    this.cooldownMs = opts.cooldownMs ?? 0
    this.emitExitEvent = opts.emitExitEvent ?? false
  }

  evaluate(state: FlightState): CountryEnteredEvent | CountryExitedEvent | null {
    const isInside = booleanPointInPolygon(point([state.lng, state.lat]), this.polygon)

    // İlk değerlendirme: membership'i kaydet, event atma
    if (this.wasInside === null) {
      this.wasInside = isInside
      return null
    }

    if (!this.wasInside && isInside) {
      this.wasInside = true
      return {
        type: 'COUNTRY_ENTERED',
        countryCode: this.countryCode,
        countryName: this.countryName,
        timestamp: Date.now(),
      }
    }

    if (this.wasInside && !isInside) {
      this.wasInside = false
      if (this.emitExitEvent) {
        return {
          type: 'COUNTRY_EXITED',
          countryCode: this.countryCode,
          timestamp: Date.now(),
        }
      }
    }

    return null
  }

  /** Test/debug için: durum sıfırlama */
  reset(): void {
    this.wasInside = null
  }
}
