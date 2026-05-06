import { useEffect, useState } from 'react'
import { eventBus } from '@core/events/eventBus'

/**
 * Uçağın üzerinde bulunduğu ülkeyi takip eder.
 * COUNTRY_ENTERED → güncellenir, COUNTRY_EXITED → temizlenir.
 */
export function useCurrentCountry(): string | null {
  const [countryCode, setCountryCode] = useState<string | null>(null)

  useEffect(() => {
    const offEnter = eventBus.on('COUNTRY_ENTERED', evt => {
      setCountryCode(evt.countryCode)
    })
    const offExit = eventBus.on('COUNTRY_EXITED', evt => {
      setCountryCode(prev => (prev === evt.countryCode ? null : prev))
    })
    return () => {
      offEnter()
      offExit()
    }
  }, [])

  return countryCode
}
