import { useEffect, useRef } from 'react'
import maplibregl, { type Map as MapLibreMap, type Marker as MapLibreMarker } from 'maplibre-gl'
import { useFlightStore } from '@core/flight/flightStore'
import planeImg from '@assets/images/thy-plane.png'
import styles from './MapView.module.css'

interface AircraftMarkerProps {
  map: MapLibreMap
}

/** ease-out cubic — hız başta yüksek, sona doğru yavaşlar */
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

/**
 * THY uçak marker'ı.
 *
 * Pozisyon güncelleme: CSS transition yerine rAF döngüsü kullanılır.
 * Her yeni hedef pozisyon geldiğinde mevcut görüntü pozisyonundan
 * 1000ms'de (update aralığıyla eş) ease-out interpolasyonla kayar.
 * Bu sayede harita güncellemelerinde transform sıfırlanma problemi yaşanmaz.
 */
export function AircraftMarker({ map }: AircraftMarkerProps) {
  const storeLat     = useFlightStore(s => s.state.lat)
  const storeLng     = useFlightStore(s => s.state.lng)
  const storeBearing = useFlightStore(s => s.state.bearing)

  const markerRef  = useRef<MapLibreMarker | null>(null)
  // Bob animasyonundan bağımsız flip için wrapper ref
  const flipRef    = useRef<HTMLDivElement | null>(null)
  // Şu an ekranda gösterilen gerçek pozisyon
  const displayRef = useRef({ lat: storeLat, lng: storeLng })
  // Animasyon frame handle
  const frameRef   = useRef<number>(0)

  // Marker oluştur — sadece map değişince
  useEffect(() => {
    const el = document.createElement('div')
    el.className = styles.aircraftMarker
    el.setAttribute('aria-label', 'Uçak konumu')

    // Flip wrapper'ı img'den ayrı tutuyoruz:
    // img'deki bob animasyonu transform kullandığı için
    // scaleX doğrudan img'ye yazılsa animasyon üzerine yazar.
    const flipDiv = document.createElement('div')
    flipDiv.style.cssText = 'display:flex;align-items:center;justify-content:center;transition:transform 0.4s ease'
    flipRef.current = flipDiv

    const halo = document.createElement('div')
    halo.className = styles.aircraftHalo

    const img = document.createElement('img')
    img.src = planeImg
    img.alt = ''
    img.className = styles.aircraftImg
    img.draggable = false

    flipDiv.appendChild(img)
    el.appendChild(halo)
    el.appendChild(flipDiv)

    const marker = new maplibregl.Marker({ element: el, rotationAlignment: 'viewport' })
      .setLngLat([displayRef.current.lng, displayRef.current.lat])
      .addTo(map)

    markerRef.current = marker

    return () => {
      cancelAnimationFrame(frameRef.current)
      marker.remove()
      markerRef.current = null
      flipRef.current = null
    }
  }, [map]) // eslint-disable-line react-hooks/exhaustive-deps

  // Bearing değişince wrapper'a scaleX uygula — img'nin bob animasyonunu bozmaz
  useEffect(() => {
    if (!flipRef.current) return
    // Uçak görseli sola bakıyor (nose left).
    // Doğuya gidince (sin > 0) sağa çevirmeliyiz.
    const goingEast = Math.sin(storeBearing * Math.PI / 180) > 0
    flipRef.current.style.transform = goingEast ? 'scaleX(-1)' : 'scaleX(1)'
  }, [storeBearing])

  // Yeni hedef pozisyon geldiğinde smooth animasyon başlat
  useEffect(() => {
    if (!markerRef.current) return

    const startLng = displayRef.current.lng
    const startLat = displayRef.current.lat
    const endLng   = storeLng
    const endLat   = storeLat
    const DURATION = 1000         // ms — tick aralığıyla eşleştirildi
    const startTime = performance.now()

    cancelAnimationFrame(frameRef.current)

    function animate(now: number) {
      const raw    = (now - startTime) / DURATION
      const t      = Math.min(raw, 1)
      const eased  = easeOutCubic(t)

      const lng = startLng + (endLng - startLng) * eased
      const lat = startLat + (endLat - startLat) * eased

      displayRef.current = { lat, lng }
      markerRef.current?.setLngLat([lng, lat])

      if (t < 1) {
        frameRef.current = requestAnimationFrame(animate)
      }
    }

    frameRef.current = requestAnimationFrame(animate)
  }, [storeLat, storeLng])

  return null
}
