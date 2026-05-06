// Turf.js wrapper'ları — Faz 2'de doldurulacak
// Şimdilik tip tanımları ve stub'lar var

export interface LatLng {
  lat: number
  lng: number
}

export function toTurfPoint(latLng: LatLng): [number, number] {
  return [latLng.lng, latLng.lat]
}
