import { create } from 'zustand'
import type { FlightState } from './types'
import { INITIAL_FLIGHT_STATE } from './types'

interface FlightStore {
  state: FlightState
  speedMultiplier: number
  setState: (state: FlightState) => void
  setSpeedMultiplier: (multiplier: number) => void
  reset: () => void
}

export const useFlightStore = create<FlightStore>(set => ({
  state: INITIAL_FLIGHT_STATE,
  speedMultiplier: 1,
  setState: (state: FlightState) => set({ state }),
  setSpeedMultiplier: (multiplier: number) => set({ speedMultiplier: multiplier }),
  reset: () => set({ state: INITIAL_FLIGHT_STATE, speedMultiplier: 1 }),
}))
