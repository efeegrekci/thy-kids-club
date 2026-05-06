import type { StyleSpecification } from 'maplibre-gl'
import { MAP_DEFAULT_ZOOM } from '@shared/constants'
import type { Airport } from '@content/airports/airports'
import { createCartoonStyle } from './cartoonStyle'

const MAPTILER_KEY = import.meta.env.VITE_MAPTILER_API_KEY as string | undefined

/**
 * Harita stili — her zaman özel cartoon style kullanılır.
 * MapTiler key varsa terrain-rgb DEM + hillshading eklenerek 3D görünüm aktif olur.
 */
export const MAP_STYLE: string | StyleSpecification = createCartoonStyle(MAPTILER_KEY)

export function getMapInitialView(origin: Airport, destination: Airport) {
  return {
    center: [
      (origin.lng + destination.lng) / 2,
      (origin.lat + destination.lat) / 2,
    ] as [number, number],
    zoom: MAP_DEFAULT_ZOOM,
    pitch: 0,
    bearing: 0,
  }
}

// MapLibre kaynak ve layer ID'leri — tek yerden referans
export const ROUTE_SOURCE_FULL = 'flight-route-full'
export const ROUTE_SOURCE_TRAVELED = 'flight-route-traveled'
export const ROUTE_LAYER_REMAINING = 'route-layer-remaining'
export const ROUTE_LAYER_TRAVELED = 'route-layer-traveled'
export const ENDPOINT_SOURCE = 'flight-endpoints'
export const ENDPOINT_LAYER = 'flight-endpoints-layer'

// Kamera takip ayarları
export const CAMERA_FOLLOW_DURATION_MS = 800
export const CAMERA_FOCUS_ZOOM = 5
export const CAMERA_OVERVIEW_PADDING = 80
