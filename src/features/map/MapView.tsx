import { useEffect, useRef, useState, useCallback } from 'react'
import maplibregl, { type Map as MapLibreMap } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { useTranslation } from 'react-i18next'
import { useFlightStore } from '@core/flight/flightStore'
import { activeFlightRoute } from '@core/flight/route'
import { useRouteStore } from '@core/flight/routeStore'
import {
  CAMERA_FOCUS_ZOOM,
  CAMERA_FOLLOW_DURATION_MS,
  CAMERA_OVERVIEW_PADDING,
  MAP_STYLE,
  getMapInitialView,
} from './mapConfig'
import { RouteLayer } from './RouteLayer'
import { AircraftMarker } from './AircraftMarker'
import { CameraController } from './CameraController'
import { LandmarkLayer } from './LandmarkLayer'
import { EndpointMarkers } from './EndpointMarkers'
import styles from './MapView.module.css'

interface MapViewProps {
  onLandmarkClick?: (landmarkId: string) => void
}

/**
 * Harita konteyner'i. MapLibre instance'ı bir kere oluşturur, child component'ler
 * (RouteLayer, AircraftMarker, CameraController) load event'inden sonra register olur.
 *
 * routeKey (routeStore'dan) değiştiğinde App.tsx'teki key prop'u bu bileşeni
 * tamamen remount eder — rota değişimlerini temiz şekilde işler.
 */
export function MapView({ onLandmarkClick }: MapViewProps = {}) {
  const { t, i18n } = useTranslation()
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const [mapReady, setMapReady] = useState(false)
  const [followMode, setFollowMode] = useState(true)

  const flightLat = useFlightStore(s => s.state.lat)
  const flightLng = useFlightStore(s => s.state.lng)

  const origin = useRouteStore(s => s.origin)
  const destination = useRouteStore(s => s.destination)

  // Harita kurulumu
  useEffect(() => {
    if (!containerRef.current) return

    const initialView = getMapInitialView(origin, destination)

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: MAP_STYLE,
      center: initialView.center,
      zoom: initialView.zoom,
      pitch: 25,
      attributionControl: { compact: true },
      pitchWithRotate: false,
      dragRotate: false,
      touchPitch: false,
    })

    mapRef.current = map

    map.on('load', () => {
      // 3D terrain — sadece kaynak varsa aktif, hata fırlatırsa devam et
      if (map.getSource('terrain')) {
        try {
          map.setTerrain({ source: 'terrain', exaggeration: 1.5 })
        } catch (e) {
          console.warn('[THY Kids] Terrain etkinleştirilemedi:', e)
        }
      }

      // Tüm overview rotanın ilk yüklemede görünmesi
      const total = activeFlightRoute.getRouteGeometry()
      const coords = total.geometry.coordinates
      if (coords.length > 0) {
        const lngs = coords.map(c => c[0])
        const lats = coords.map(c => c[1])
        const bounds: [[number, number], [number, number]] = [
          [Math.min(...lngs), Math.min(...lats)],
          [Math.max(...lngs), Math.max(...lats)],
        ]
        map.fitBounds(bounds, { padding: CAMERA_OVERVIEW_PADDING, duration: 0 })
      }
      setMapReady(true)
    })

    return () => {
      map.remove()
      mapRef.current = null
      setMapReady(false)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Dil değişince haritadaki ülke ve şehir label'larını güncelle
  useEffect(() => {
    const map = mapRef.current
    if (!map || !mapReady) return
    const lang = i18n.language === 'tr' ? 'tr' : 'en'
    const textField = ['coalesce', ['get', `name:${lang}`], ['get', 'name:latin'], ['get', 'name']] as maplibregl.ExpressionSpecification
    const labelLayers = ['place-country-label', 'place-city-label', 'place-town-label']
    for (const layerId of labelLayers) {
      if (map.getLayer(layerId)) {
        map.setLayoutProperty(layerId, 'text-field', textField)
      }
    }
  }, [i18n.language, mapReady])

  const handleFocusAircraft = useCallback(() => {
    const map = mapRef.current
    if (!map) return
    map.easeTo({
      center: [flightLng, flightLat],
      zoom: CAMERA_FOCUS_ZOOM,
      duration: CAMERA_FOLLOW_DURATION_MS,
    })
    setFollowMode(true)
  }, [flightLat, flightLng])

  const handleOverview = useCallback(() => {
    const map = mapRef.current
    if (!map) return
    const bounds: [[number, number], [number, number]] = [
      [Math.min(origin.lng, destination.lng), Math.min(origin.lat, destination.lat)],
      [Math.max(origin.lng, destination.lng), Math.max(origin.lat, destination.lat)],
    ]
    map.fitBounds(bounds, { padding: CAMERA_OVERVIEW_PADDING, duration: CAMERA_FOLLOW_DURATION_MS })
    setFollowMode(false)
  }, [origin, destination])

  return (
    <div className={styles.mapWrapper}>
      <div ref={containerRef} className={styles.mapContainer} />

      {mapReady && mapRef.current && (
        <>
          <RouteLayer map={mapRef.current} />
          <EndpointMarkers map={mapRef.current} />
          <LandmarkLayer map={mapRef.current} onLandmarkClick={onLandmarkClick} />
          <AircraftMarker map={mapRef.current} />
          <CameraController
            map={mapRef.current}
            followMode={followMode}
            onUserInteract={() => setFollowMode(false)}
          />
        </>
      )}

      <div className={styles.cameraControls}>
        <button
          className={`${styles.cameraBtn} ${followMode ? styles.cameraBtnActive : ''}`}
          onClick={handleFocusAircraft}
          aria-label={t('hud.focusAircraft')}
          title={t('hud.focusAircraft')}
        >
          ✈️
        </button>
        <button
          className={styles.cameraBtn}
          onClick={handleOverview}
          aria-label="Tüm rotayı göster"
          title="Tüm rotayı göster"
        >
          🗺️
        </button>
      </div>
    </div>
  )
}
