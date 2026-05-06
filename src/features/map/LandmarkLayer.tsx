import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import maplibregl, { type Map as MapLibreMap, type Marker as MapLibreMarker } from 'maplibre-gl'
import { LANDMARKS } from '@content/landmarks/landmarks'
import { isOffRouteLandmark } from '@content/landmarks/landmarkOrder'
import { LANDMARK_SVGS } from './landmarkSvgs'
import styles from './MapView.module.css'

/** Türkçe → İngilizce şehir adı eşlemesi */
const CITY_EN: Record<string, string> = {
  'İstanbul': 'Istanbul',
  'Kapadokya': 'Cappadocia',
  'Efes': 'Ephesus',
  'Moskova': 'Moscow',
  'Sofya': 'Sofia',
  'Belgrad': 'Belgrade',
  'Bükreş': 'Bucharest',
  'Budapeşte': 'Budapest',
  'Viyana': 'Vienna',
  'Prag': 'Prague',
  'Bavyera': 'Bavaria',
  'Köln': 'Cologne',
  'Normandiya': 'Normandy',
  'Roma': 'Rome',
  'Venedik': 'Venice',
  'Barselona': 'Barcelona',
  'Brüksel': 'Brussels',
  'Londra': 'London',
  'Lizbon': 'Lisbon',
  'Atina': 'Athens',
  'Kopenhag': 'Copenhagen',
}

interface LandmarkLayerProps {
  map: MapLibreMap
  onLandmarkClick?: (landmarkId: string) => void
}

export function LandmarkLayer({ map, onLandmarkClick }: LandmarkLayerProps) {
  const { i18n } = useTranslation()
  const markersRef = useRef<MapLibreMarker[]>([])
  const lang = i18n.language

  useEffect(() => {
    const markers: MapLibreMarker[] = []

    for (const lm of LANDMARKS) {
      const svg = LANDMARK_SVGS[lm.id] ?? ''
      const offRoute = isOffRouteLandmark(lm.id)

      const cityLabel = lang === 'en' ? (CITY_EN[lm.city] ?? lm.city) : lm.city

      // Root element'e ASLA scale/transform ekleme — MapLibre bunu konumlandırma için kullanır.
      const btnClass = offRoute
        ? `${styles.landmarkButton} ${styles.landmarkButtonOffRoute}`
        : styles.landmarkButton
      const lblClass = offRoute
        ? `${styles.landmarkLabel} ${styles.landmarkLabelOffRoute}`
        : styles.landmarkLabel

      const el = document.createElement('div')
      el.className = styles.landmark
      el.setAttribute('aria-label', lm.title)
      el.setAttribute('role', 'button')
      el.setAttribute('tabindex', '0')
      el.innerHTML = `
        <button class="${btnClass}" type="button" aria-label="${lm.title}">
          <div class="${styles.landmarkIcon3d}">${svg}</div>
          <div class="${lblClass}">
            <span class="${styles.landmarkCity}">${cityLabel}</span>
          </div>
        </button>
      `

      const button = el.querySelector('button')
      if (button && onLandmarkClick) {
        button.addEventListener('click', e => {
          e.stopPropagation()
          onLandmarkClick(lm.id)
        })
      }

      const marker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
        .setLngLat([lm.lng, lm.lat])
        .addTo(map)
      markers.push(marker)
    }

    markersRef.current = markers

    return () => {
      markers.forEach(m => m.remove())
      markersRef.current = []
    }
  }, [map, onLandmarkClick, lang]) // lang değişince marker'lar yeniden oluşturulur

  return null
}
