import type { LayerSpecification, StyleSpecification } from 'maplibre-gl'

/**
 * Pastel cartoon harita stili.
 * MapTiler key verilirse terrain-rgb DEM kaynağı + hillshading eklenir → 3D görünüm.
 */
export function createCartoonStyle(maptilerKey?: string): StyleSpecification {
  const hasTerrain = !!maptilerKey

  const sources: StyleSpecification['sources'] = {
    omt: {
      type: 'vector',
      url: 'https://tiles.openfreemap.org/planet',
    },
  }

  if (hasTerrain) {
    sources['terrain'] = {
      type: 'raster-dem',
      tiles: [`https://api.maptiler.com/tiles/terrain-rgb-v2/{z}/{x}/{y}.webp?key=${maptilerKey}`],
      tileSize: 256,
      encoding: 'mapbox',
      minzoom: 0,
      maxzoom: 12,
    }
  }

  const hillshadeLayers: LayerSpecification[] = hasTerrain
    ? [
        {
          id: 'hillshade',
          type: 'hillshade',
          source: 'terrain',
          paint: {
            'hillshade-exaggeration': 0.45,
            'hillshade-shadow-color': '#8aaa94',
            'hillshade-highlight-color': '#ffffff',
            'hillshade-accent-color': '#9ec8a0',
            'hillshade-illumination-anchor': 'viewport',
          },
        },
      ]
    : []

  return {
    version: 8,
    name: 'THY Kids Cartoon',
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources,
    layers: [
      { id: 'background', type: 'background', paint: { 'background-color': '#a8dceb' } },

      ...hillshadeLayers,

      {
        id: 'land',
        type: 'fill',
        source: 'omt',
        'source-layer': 'landcover',
        paint: {
          'fill-color': [
            'match',
            ['get', 'class'],
            'wood',  '#86c269',
            'grass', '#bce19a',
            'sand',  '#eed9b5',
            'ice',   '#e8f4f7',
            '#bee0a0',
          ],
          'fill-opacity': 0.85,
        },
      },

      {
        id: 'park',
        type: 'fill',
        source: 'omt',
        'source-layer': 'park',
        paint: { 'fill-color': '#9dd084', 'fill-opacity': 0.55 },
      },

      {
        id: 'water',
        type: 'fill',
        source: 'omt',
        'source-layer': 'water',
        paint: { 'fill-color': '#7ec8e3' },
      },

      {
        id: 'water-outline',
        type: 'line',
        source: 'omt',
        'source-layer': 'water',
        paint: { 'line-color': '#ffffff', 'line-width': 1.2, 'line-opacity': 0.55 },
      },

      {
        id: 'waterway',
        type: 'line',
        source: 'omt',
        'source-layer': 'waterway',
        paint: { 'line-color': '#7ec8e3', 'line-width': 1.0, 'line-opacity': 0.7 },
      },

      {
        id: 'boundary-country',
        type: 'line',
        source: 'omt',
        'source-layer': 'boundary',
        filter: ['==', ['get', 'admin_level'], 2],
        paint: {
          'line-color': '#ffffff',
          'line-width': 1.2,
          'line-opacity': 0.6,
          'line-dasharray': [2, 3],
        },
      },

      {
        id: 'place-country-label',
        type: 'symbol',
        source: 'omt',
        'source-layer': 'place',
        filter: ['==', ['get', 'class'], 'country'],
        layout: {
          'text-field': ['coalesce', ['get', 'name:tr'], ['get', 'name:en'], ['get', 'name']],
          'text-font': ['Noto Sans Bold'],
          'text-size': ['interpolate', ['linear'], ['zoom'], 2, 11, 4, 18, 6, 26],
          'text-letter-spacing': 0.18,
          'text-transform': 'uppercase',
          'text-max-width': 8,
        },
        paint: {
          'text-color': '#5e4b37',
          'text-halo-color': '#ffffff',
          'text-halo-width': 2,
          'text-opacity': 0.85,
        },
      },
    ],
  }
}

export const cartoonStyle = createCartoonStyle()
