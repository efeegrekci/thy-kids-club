import distance from '@turf/distance'
import { point } from '@turf/helpers'
import type { Trigger } from './types'
import type { FlightState } from '@core/flight/types'
import type { LandmarkProximityEvent } from '@core/events/types'

export interface ProximityTriggerOptions {
  id: string
  landmarkId: string
  lat: number
  lng: number
  proximityKm: number
  cooldownMs?: number
}

/**
 * Uçak landmark koordinatına `proximityKm` mesafe içinde girdiğinde fire eder.
 * Cooldown ile çıkış-giriş chatter'ı engellenir.
 *
 * Why distance-based değil polygon-based: Landmark bir nokta — daire (radius) anlamı
 * mantıklı; polygon overhead'i gereksiz.
 */
export class ProximityTrigger implements Trigger {
  readonly id: string
  readonly type = 'progress' as const // şu an enum'da daha uygun bir değer yok; Faz 9'da 'proximity' eklenebilir
  readonly cooldownMs: number

  private wasInside: boolean | null = null
  private readonly landmarkId: string
  private readonly lat: number
  private readonly lng: number
  private readonly proximityKm: number

  constructor(opts: ProximityTriggerOptions) {
    this.id = opts.id
    this.landmarkId = opts.landmarkId
    this.lat = opts.lat
    this.lng = opts.lng
    this.proximityKm = opts.proximityKm
    this.cooldownMs = opts.cooldownMs ?? 0
  }

  evaluate(state: FlightState): LandmarkProximityEvent | null {
    const distKm = distance(
      point([state.lng, state.lat]),
      point([this.lng, this.lat]),
      { units: 'kilometers' }
    )
    const isInside = distKm <= this.proximityKm

    if (this.wasInside === null) {
      this.wasInside = isInside
      return null
    }

    if (!this.wasInside && isInside) {
      this.wasInside = true
      return {
        type: 'LANDMARK_PROXIMITY',
        landmarkId: this.landmarkId,
        distanceKm: distKm,
        timestamp: Date.now(),
      }
    }

    if (this.wasInside && !isInside) {
      this.wasInside = false
    }

    return null
  }

  reset(): void {
    this.wasInside = null
  }
}
