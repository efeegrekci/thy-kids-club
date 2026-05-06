import { point, lineString } from '@turf/helpers'
import distance from '@turf/distance'
import bearing from '@turf/bearing'
import along from '@turf/along'
import greatCircle from '@turf/great-circle'
import type { Feature, LineString, Position } from 'geojson'

export interface LatLng {
  lat: number
  lng: number
}

export interface RouteSample {
  lat: number
  lng: number
  bearing: number             // 0-360, kuzey 0
  distanceTraveledKm: number
  distanceRemainingKm: number
  totalDistanceKm: number
}

/**
 * İki nokta arası great-circle rotasını precompute eder.
 * `sampleAt(t)` ile t∈[0,1] arasında interpole pozisyon döner.
 *
 * Why: Her tick'te Turf.js'in greatCircle'ını yeniden hesaplamak pahalı.
 * Bir kere precompute edip along() ile sample almak çok daha hızlı.
 */
export class GreatCircleRoute {
  private routeLine: Feature<LineString>
  private totalDistanceKm: number
  private destination: LatLng

  constructor(origin: LatLng, destination: LatLng, npoints: number = 100) {
    this.destination = destination
    const start = point([origin.lng, origin.lat])
    const end = point([destination.lng, destination.lat])

    // Turf great-circle, kutup/antimeridyen geçişlerinde MultiLineString dönebilir.
    // İST→CDG kuzey yarımkürede güvenli ama generic koruma ekliyoruz.
    const gc = greatCircle(start, end, { npoints })
    if (gc.geometry.type === 'MultiLineString') {
      const coords = gc.geometry.coordinates.reduce<Position[]>(
        (longest, segment) => (segment.length > longest.length ? segment : longest),
        []
      )
      this.routeLine = lineString(coords)
    } else {
      this.routeLine = gc as Feature<LineString>
    }

    this.totalDistanceKm = distance(start, end, { units: 'kilometers' })
  }

  /**
   * t∈[0,1] için rota üzerinde örnek nokta döner.
   * Bearing: o anki konumdan hedefe doğru yön.
   */
  sampleAt(t: number): RouteSample {
    const clamped = Math.min(1, Math.max(0, t))
    const traveled = this.totalDistanceKm * clamped

    const sampledPoint = along(this.routeLine, traveled, { units: 'kilometers' })
    const [lng, lat] = sampledPoint.geometry.coordinates

    let brg: number
    if (clamped >= 1) {
      const prev = along(this.routeLine, Math.max(0, traveled - 0.5), { units: 'kilometers' })
      brg = bearing(prev, sampledPoint)
    } else {
      const dest = point([this.destination.lng, this.destination.lat])
      brg = bearing(sampledPoint, dest)
    }

    if (brg < 0) brg += 360

    return {
      lat,
      lng,
      bearing: brg,
      distanceTraveledKm: traveled,
      distanceRemainingKm: this.totalDistanceKm - traveled,
      totalDistanceKm: this.totalDistanceKm,
    }
  }

  getTotalDistanceKm(): number {
    return this.totalDistanceKm
  }

  getRouteGeometry(): Feature<LineString> {
    return this.routeLine
  }
}
