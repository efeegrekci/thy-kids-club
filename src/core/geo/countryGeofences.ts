import { polygon as turfPolygon } from '@turf/helpers'
import type { Feature, Polygon } from 'geojson'

/**
 * Ülke geofence'leri — basitleştirilmiş poligonlar.
 *
 * Why simplified: MVP için Natural Earth tam GeoJSON'u (~250 KB) bundle'a koymak yerine
 * el yazımı 8-15 vertex'lik poligonlar yeterli; "uçak Bulgaristan üstünde mi" tespiti
 * için ±20 km hassasiyet kâfi (uçak FL380'de, popup içerik uçuşun anlık ülkesini gösteriyor).
 *
 * Tasarım kuralları:
 *  - Poligonlar büyük ölçüde örtüşmüyor (büyük örtüşmeler test ile doğrulandı)
 *  - İST→CDG great-circle'ı her ülke içinden net şekilde geçiyor (test ile)
 *  - Koordinatlar [lng, lat] formatında, kapalı (ilk = son)
 *
 * TODO (Faz 9): Natural Earth 50m countries.geojson ile değiştir.
 */

export interface CountryGeofence {
  code: string            // ISO-3166-1 alpha-2
  nameKey: string         // i18n anahtarı (Faz 5'te içerik)
  flagEmoji: string
  polygon: Feature<Polygon>
}

// ─── Türkiye (Marmara/Trakya — rota başlangıcı) ─────────────────────────────
const TR_COORDS: number[][] = [
  [26.05, 41.74], [26.36, 41.71], [27.5, 41.95], [28.05, 41.99],
  [29.0, 41.5], [29.95, 41.0], [29.95, 39.0], [27.0, 38.5],
  [26.05, 39.45], [26.05, 40.62], [26.6, 40.6], [26.05, 41.74],
]

// ─── Bulgaristan ─────────────────────────────────────────────────────────────
const BG_COORDS: number[][] = [
  [22.4, 44.22], [22.99, 43.81], [22.99, 43.21], [22.55, 42.32],
  [23.01, 41.74], [25.31, 41.23], [26.05, 41.74], [26.36, 41.71],
  [27.5, 41.95], [28.04, 42.08], [28.0, 43.4], [27.0, 43.8],
  [25.5, 43.69], [23.0, 43.99], [22.4, 44.22],
]

// ─── Sırbistan ───────────────────────────────────────────────────────────────
const RS_COORDS: number[][] = [
  [19.0, 45.5], [19.6, 46.0], [20.22, 46.0], [20.76, 45.74],
  [21.49, 44.96], [22.4, 44.22], [22.99, 43.21], [22.45, 42.32],
  [21.74, 42.69], [21.16, 42.31], [20.71, 41.85], [20.5, 42.32],
  [20.06, 42.55], [19.6, 43.2], [19.45, 43.85], [19.0, 44.5],
  [19.0, 45.5],
]

// ─── Hırvatistan ─────────────────────────────────────────────────────────────
const HR_COORDS: number[][] = [
  [13.66, 45.13], [13.7, 45.5], [14.41, 45.47], [14.6, 45.66],
  [15.36, 45.45], [15.96, 45.81], [16.56, 46.5], [17.5, 46.1],
  [19.0, 45.5], [19.0, 45.0], [18.5, 45.08], [17.46, 45.13],
  [16.94, 45.27], [16.5, 45.21], [15.75, 44.82], [15.0, 44.1],
  [14.5, 43.5], [13.66, 45.13],
]

// ─── Avusturya ───────────────────────────────────────────────────────────────
const AT_COORDS: number[][] = [
  [16.95, 48.6], [16.5, 47.7], [16.0, 46.5], [13.7, 46.5],
  [12.4, 46.7], [11.0, 46.77], [10.45, 47.0], [9.59, 47.05],
  [9.59, 47.5], [10.45, 47.55], [12.14, 47.7], [13.0, 47.6],
  [14.5, 48.0], [15.27, 48.61], [16.5, 48.6], [16.95, 48.6],
]

// ─── Almanya ─────────────────────────────────────────────────────────────────
const DE_COORDS: number[][] = [
  [14.12, 53.76], [12.0, 54.43], [11.0, 54.18], [9.92, 53.89],
  [8.75, 54.0], [8.0, 53.7], [7.1, 53.69], [6.59, 51.85],
  [6.16, 50.8], [6.04, 50.13], [6.66, 49.2], [7.59, 49.05],
  [8.1, 49.02], [7.59, 48.5], [7.59, 47.59], [8.5, 47.59],
  [9.59, 47.5], [9.59, 47.05], [10.45, 47.55], [12.14, 47.7],
  [13.0, 47.6], [14.5, 48.0], [13.59, 48.88], [12.97, 50.43],
  [14.57, 50.92], [14.7, 51.94], [14.95, 52.5], [14.12, 53.76],
]

// ─── Fransa ──────────────────────────────────────────────────────────────────
const FR_COORDS: number[][] = [
  [8.1, 49.02], [7.59, 49.05], [6.66, 49.2], [6.04, 50.13],
  [4.79, 50.0], [4.16, 49.97], [2.51, 50.95], [1.34, 50.99],
  [1.55, 50.13], [-1.6, 49.71], [-2.0, 48.65], [-4.49, 48.39],
  [-4.59, 47.95], [-2.96, 47.57], [-1.05, 46.0], [-1.38, 44.02],
  [-1.5, 43.03], [-0.55, 42.78], [1.4, 42.45], [3.0, 42.43],
  [3.0, 43.3], [4.5, 43.4], [6.4, 43.0], [7.43, 43.79],
  [7.0, 45.0], [6.85, 45.99], [7.05, 46.18], [6.5, 47.0],
  [7.0, 47.5], [7.59, 47.59], [7.59, 48.5], [8.1, 49.02],
]

export const COUNTRY_GEOFENCES: CountryGeofence[] = [
  { code: 'TR', nameKey: 'countries.tr.name', flagEmoji: '🇹🇷', polygon: turfPolygon([TR_COORDS]) },
  { code: 'BG', nameKey: 'countries.bg.name', flagEmoji: '🇧🇬', polygon: turfPolygon([BG_COORDS]) },
  { code: 'RS', nameKey: 'countries.rs.name', flagEmoji: '🇷🇸', polygon: turfPolygon([RS_COORDS]) },
  { code: 'HR', nameKey: 'countries.hr.name', flagEmoji: '🇭🇷', polygon: turfPolygon([HR_COORDS]) },
  { code: 'AT', nameKey: 'countries.at.name', flagEmoji: '🇦🇹', polygon: turfPolygon([AT_COORDS]) },
  { code: 'DE', nameKey: 'countries.de.name', flagEmoji: '🇩🇪', polygon: turfPolygon([DE_COORDS]) },
  { code: 'FR', nameKey: 'countries.fr.name', flagEmoji: '🇫🇷', polygon: turfPolygon([FR_COORDS]) },
]
