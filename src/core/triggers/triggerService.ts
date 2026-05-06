import { useEffect } from 'react'
import { useFlightStore } from '@core/flight/flightStore'
import { triggerEngine } from './triggerEngine'
import { GeofenceTrigger } from './GeofenceTrigger'
import { ProximityTrigger } from './ProximityTrigger'
import { COUNTRY_GEOFENCES } from '@core/geo/countryGeofences'
import { LANDMARKS } from '@content/landmarks/landmarks'
import { TRIGGER_COOLDOWN_MS } from '@shared/constants'

let initialized = false

export function registerDefaultTriggers(): void {
  if (initialized) return

  // Ülke giriş tetikleyicileri
  for (const geofence of COUNTRY_GEOFENCES) {
    triggerEngine.register(
      new GeofenceTrigger({
        id: `geofence-${geofence.code}`,
        countryCode: geofence.code,
        countryName: geofence.code,
        polygon: geofence.polygon,
        cooldownMs: TRIGGER_COOLDOWN_MS,
      })
    )
  }

  // Tüm landmark'lar için proximity tetikleyici kaydet.
  // Uçak hangi landmark'ın proximityKm menzilinde gerçekten geçerse o tetiklenir;
  // rotadan uzak olanlar hiç ateşlenmez — filtreleme doğal olarak gerçekleşir.
  for (const lm of LANDMARKS) {
    triggerEngine.register(
      new ProximityTrigger({
        id: `landmark-${lm.id}`,
        landmarkId: lm.id,
        lat: lm.lat,
        lng: lm.lng,
        proximityKm: lm.proximityKm,
        cooldownMs: TRIGGER_COOLDOWN_MS,
      })
    )
  }

  initialized = true
}

export function useTriggerEngine(): void {
  useEffect(() => {
    registerDefaultTriggers()

    const unsubscribe = useFlightStore.subscribe(store => {
      triggerEngine.evaluate(store.state)
    })

    return () => {
      unsubscribe()
    }
  }, [])
}
