import nearestPointOnLine from '@turf/nearest-point-on-line'
import { point } from '@turf/helpers'
import type { GreatCircleRoute } from '@core/flight/greatCircle'
import { activeFlightRoute } from '@core/flight/route'
import { LANDMARKS, type LandmarkContent } from './landmarks'

export interface LandmarkRouteEntry {
  landmark: LandmarkContent
  routeIndex: number
  /** Rota çizgisi boyunca kümülatif mesafe (sıralama için) */
  routeDistanceKm: number
  /** Rota çizgisine dik mesafe — proximityKm ile karşılaştırılır */
  distToRouteKm: number
}

/**
 * Landmark'ın rota çizgisi üzerindeki en yakın noktaya olan iki mesafeyi döner:
 *  - location: rota başından itibaren kümülatif km (sıralama)
 *  - dist: rota çizgisine dik mesafe (proximity kontrolü)
 */
function computeDistances(
  lm: LandmarkContent,
  route: GreatCircleRoute
): { location: number; dist: number } {
  const geometry = route.getRouteGeometry()
  const lmPoint  = point([lm.lng, lm.lat])
  const nearest  = nearestPointOnLine(geometry, lmPoint, { units: 'kilometers' })
  return {
    location: nearest.properties.location ?? 0,
    dist:     nearest.properties.dist     ?? Infinity,
  }
}

/** Rotanın ilk X km'si içindeki landmark'lar discovery sayacından çıkarılır (kalkış şehri). */
const MIN_DISCOVERY_DISTANCE_KM = 200

let _cachedRoute: GreatCircleRoute | null = null
let _cachedOrder: LandmarkRouteEntry[] = []

function getCachedOrder(): LandmarkRouteEntry[] {
  if (_cachedRoute !== activeFlightRoute) {
    _cachedRoute = activeFlightRoute
    _cachedOrder = LANDMARKS
      .map(lm => {
        const { location, dist } = computeDistances(lm, activeFlightRoute)
        return { landmark: lm, routeDistanceKm: location, distToRouteKm: dist }
      })
      .sort((a, b) => a.routeDistanceKm - b.routeDistanceKm)
      .map((entry, idx) => ({ ...entry, routeIndex: idx + 1 }))
  }
  return _cachedOrder
}

/**
 * Bir landmark "keşif"e dahil mi?
 * Rota çizgisine olan dik mesafe <= landmark'ın kendi proximityKm değeri ise evet.
 * Yani uçak yolculuk boyunca o landmark'a yaklaşabilecek demektir.
 */
function isReachableOnRoute(entry: LandmarkRouteEntry): boolean {
  return entry.distToRouteKm <= entry.landmark.proximityKm
}

export const TOTAL_LANDMARKS = LANDMARKS.length

/** Mevcut rotada uçağın yakınından geçeceği (keşif) landmark'ların sıralı listesi.
 *  Kalkış şehri landmark'ları (MIN_DISCOVERY_DISTANCE_KM içinde) sayaçtan çıkarılır. */
export function getRouteOnlyOrder(): LandmarkRouteEntry[] {
  return getCachedOrder()
    .filter(isReachableOnRoute)
    .filter(e => e.routeDistanceKm >= MIN_DISCOVERY_DISTANCE_KM)
    .map((e, idx) => ({ ...e, routeIndex: idx + 1 }))
}

/** Mevcut rotada uçağın yakınından geçeceği landmark sayısı. */
export function getRouteLandmarkCount(): number {
  return getCachedOrder().filter(isReachableOnRoute).length
}

/** Rota-bazlı 1-tabanlı sıra — uçağın yakınından geçmeyeceği landmark için 0 döner. */
export function getRouteOnlyIndex(landmarkId: string): number {
  return getRouteOnlyOrder().findIndex(e => e.landmark.id === landmarkId) + 1
}

/** Uçağın bu landmark'ın yakınından geçmeyeceği anlamına gelir (sadece tıklanabilir). */
export function isOffRouteLandmark(landmarkId: string): boolean {
  const entry = getCachedOrder().find(e => e.landmark.id === landmarkId)
  if (!entry) return true
  return !isReachableOnRoute(entry)
}

export function getLandmarkById(id: string): LandmarkContent | undefined {
  return LANDMARKS.find(l => l.id === id)
}

export function getRouteIndex(landmarkId: string): number {
  return getCachedOrder().findIndex(e => e.landmark.id === landmarkId) + 1
}

export function getLandmarksByRoute(): LandmarkRouteEntry[] {
  return getCachedOrder()
}

/** @deprecated Yeni kod getRouteOnlyOrder() kullanmalı. */
export const LANDMARKS_BY_ROUTE: LandmarkRouteEntry[] = {
  [Symbol.iterator]: function* () { yield* getCachedOrder() },
  get length() { return getCachedOrder().length },
  findIndex(cb: (e: LandmarkRouteEntry, i: number) => boolean) {
    return getCachedOrder().findIndex(cb)
  },
  find(cb: (e: LandmarkRouteEntry, i: number) => boolean) {
    return getCachedOrder().find(cb)
  },
  map<T>(cb: (e: LandmarkRouteEntry, i: number, arr: LandmarkRouteEntry[]) => T): T[] {
    return getCachedOrder().map(cb)
  },
  forEach(cb: (e: LandmarkRouteEntry, i: number) => void) {
    getCachedOrder().forEach(cb)
  },
} as unknown as LandmarkRouteEntry[]
