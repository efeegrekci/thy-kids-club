import { useEffect } from 'react'
import type { Map as MapLibreMap } from 'maplibre-gl'
import { useFlightStore } from '@core/flight/flightStore'
import { CAMERA_FOLLOW_DURATION_MS } from './mapConfig'

interface CameraControllerProps {
  map: MapLibreMap
  followMode: boolean
  onUserInteract: () => void
}

/**
 * Kamera takip:
 *  - followMode true ise her uçuş güncellemesinde kameranın merkezini uçağa easeTo yapar
 *  - Kullanıcı haritayı sürüklerse onUserInteract callback'i çağrılır → followMode false olur
 *
 * easeTo süresi tick aralığına yakın seçildi (1000ms tick, 800ms ease) → akıcı görünüm,
 * yeni tick gelene kadar animasyon biter.
 */
export function CameraController({ map, followMode, onUserInteract }: CameraControllerProps) {
  const lat = useFlightStore(s => s.state.lat)
  const lng = useFlightStore(s => s.state.lng)

  // Kullanıcı sürükleme algılama
  useEffect(() => {
    function handleDragStart() {
      onUserInteract()
    }
    map.on('dragstart', handleDragStart)
    map.on('zoomstart', handleDragStart)
    return () => {
      map.off('dragstart', handleDragStart)
      map.off('zoomstart', handleDragStart)
    }
  }, [map, onUserInteract])

  // Pozisyon değişiminde takip
  useEffect(() => {
    if (!followMode) return
    map.easeTo({
      center: [lng, lat],
      duration: CAMERA_FOLLOW_DURATION_MS,
      essential: true,
    })
  }, [map, followMode, lat, lng])

  return null
}
