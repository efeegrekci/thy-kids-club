import { useEffect, useRef } from 'react'
import maplibregl, { type Map as MapLibreMap, type Marker as MapLibreMarker } from 'maplibre-gl'
import { useRouteStore } from '@core/flight/routeStore'
import styles from './MapView.module.css'

interface EndpointMarkersProps {
  map: MapLibreMap
}

/**
 * Kalkış (🛫) ve iniş (🛬) noktaları için DOM marker.
 * Circle layer yerine; IATA kodu + ikon içeren baloncuk görünümü.
 * MapView remount'u (routeKey) ile birlikte yeni rota bilgisini alır.
 */
export function EndpointMarkers({ map }: EndpointMarkersProps) {
  const markersRef = useRef<MapLibreMarker[]>([])
  const origin = useRouteStore(s => s.origin)
  const destination = useRouteStore(s => s.destination)

  useEffect(() => {
    const endpoints = [
      { ...origin, icon: '🛫' },
      { ...destination, icon: '🛬' },
    ]

    const markers: MapLibreMarker[] = []

    for (const ep of endpoints) {
      const el = document.createElement('div')
      el.className = styles.endpointMarker
      el.setAttribute('aria-label', `${ep.iata} — ${ep.city}`)
      el.innerHTML = `
        <div class="${styles.endpointBubble}">
          <span class="${styles.endpointIcon}" aria-hidden="true">${ep.icon}</span>
          <span class="${styles.endpointIata}">${ep.iata}</span>
        </div>
      `

      const marker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
        .setLngLat([ep.lng, ep.lat])
        .addTo(map)
      markers.push(marker)
    }

    markersRef.current = markers

    return () => {
      markers.forEach(m => m.remove())
      markersRef.current = []
    }
  }, [map, origin, destination])

  return null
}
