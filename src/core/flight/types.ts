export interface FlightState {
  lat: number
  lng: number
  altitudeFt: number
  bearing: number          // 0-360 derece
  speedKnots: number
  distanceTraveledKm: number
  distanceRemainingKm: number
  timeRemainingSeconds: number
  progress: number         // 0-1
  isActive: boolean
}

export interface FlightDataSource {
  subscribe(callback: (state: FlightState) => void): () => void
  start(): void
  stop(): void
  setSpeedMultiplier(multiplier: number): void
}

export const INITIAL_FLIGHT_STATE: FlightState = {
  lat: 41.2753,
  lng: 28.7519,
  altitudeFt: 0,
  bearing: 0,
  speedKnots: 0,
  distanceTraveledKm: 0,
  distanceRemainingKm: 0,
  timeRemainingSeconds: 0,
  progress: 0,
  isActive: false,
}
