import { useEffect } from 'react'
import type { Map as MapLibreMap } from 'maplibre-gl'
import { activeFlightRoute } from '@core/flight/route'
import {
  ROUTE_LAYER_REMAINING,
  ROUTE_SOURCE_FULL,
} from './mapConfig'

interface RouteLayerProps {
  map: MapLibreMap
}

/**
 * Tek beyaz kesikli rota çizgisi.
 * Endpoint ikonları (kalkış/iniş) EndpointMarkers.tsx tarafından DOM marker olarak render edilir.
 */
export function RouteLayer({ map }: RouteLayerProps) {
  useEffect(() => {
    const fullRoute = activeFlightRoute.getRouteGeometry()

    if (!map.getSource(ROUTE_SOURCE_FULL)) {
      map.addSource(ROUTE_SOURCE_FULL, { type: 'geojson', data: fullRoute })
    }

    if (!map.getLayer(ROUTE_LAYER_REMAINING)) {
      map.addLayer({
        id: ROUTE_LAYER_REMAINING,
        type: 'line',
        source: ROUTE_SOURCE_FULL,
        paint: {
          'line-color': '#ffffff',
          'line-width': 4,
          'line-opacity': 0.95,
          'line-dasharray': [2, 2.5],
        },
        layout: { 'line-cap': 'round', 'line-join': 'round' },
      })
    }
  }, [map])

  return null
}
