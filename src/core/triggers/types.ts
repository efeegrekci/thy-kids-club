import type { FlightState } from '../flight/types'
import type { AppEvent } from '../events/types'

export interface Trigger {
  id: string
  type: 'geofence' | 'distance' | 'time' | 'progress'
  cooldownMs: number
  evaluate(state: FlightState): AppEvent | null
}

export interface TriggerRecord {
  trigger: Trigger
  lastFiredAt: number | null
}
