import { useEffect } from 'react'
import { eventBus } from '@core/events/eventBus'
import { usePassportStore } from './passportStore'

const COUNTRY_NAMES: Record<string, string> = {
  TR: 'Türkiye',
  BG: 'Bulgaristan',
  RS: 'Sırbistan',
  HR: 'Hırvatistan',
  AT: 'Avusturya',
  DE: 'Almanya',
  FR: 'Fransa',
  CH: 'İsviçre',
  IT: 'İtalya',
  GR: 'Yunanistan',
  HU: 'Macaristan',
  ES: 'İspanya',
  PT: 'Portekiz',
  NL: 'Hollanda',
  BE: 'Belçika',
  PL: 'Polonya',
  CZ: 'Çekya',
  SK: 'Slovakya',
  RO: 'Romanya',
}

/**
 * COUNTRY_ENTERED eventlerini dinleyip passportStore'a damga & rozet yazar.
 * App.tsx'te bir kez çağrılır.
 */
export function usePassportBridge(): void {
  useEffect(() => {
    const off = eventBus.on('COUNTRY_ENTERED', evt => {
      const store = usePassportStore.getState()

      // Damga ekle
      store.addStamp({
        countryCode: evt.countryCode,
        countryName: COUNTRY_NAMES[evt.countryCode] ?? evt.countryCode,
      })

      const stampCount = usePassportStore.getState().stamps.length

      // İlk ülke rozeti
      if (stampCount === 1) {
        store.earnBadge({
          id: 'first-country',
          nameKey: 'badge.firstCountry',
          descriptionKey: 'badge.firstCountry.desc',
          iconEmoji: '🌍',
        })
      }

      // 3 ülke rozeti
      if (stampCount === 3) {
        store.earnBadge({
          id: 'explorer-3',
          nameKey: 'badge.explorer3',
          descriptionKey: 'badge.explorer3.desc',
          iconEmoji: '🗺️',
        })
      }

      // 5 ülke rozeti
      if (stampCount === 5) {
        store.earnBadge({
          id: 'globe-trotter',
          nameKey: 'badge.globeTrotter',
          descriptionKey: 'badge.globeTrotter.desc',
          iconEmoji: '🌐',
        })
      }
    })

    return off
  }, [])
}
