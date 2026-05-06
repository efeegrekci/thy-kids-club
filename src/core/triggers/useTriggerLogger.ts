import { useEffect } from 'react'
import { eventBus } from '@core/events/eventBus'

/**
 * Faz 4 doğrulaması için: tetiklenen eventleri konsola basar.
 * Faz 5'te popup'lara bağlandığında bu hook silinebilir veya sadece dev mode'da kalır.
 */
export function useTriggerLogger(): void {
  useEffect(() => {
    if (!import.meta.env.DEV) return

    const offEntered = eventBus.on('COUNTRY_ENTERED', evt => {
      // eslint-disable-next-line no-console
      console.log(
        `%c🌍 ${evt.countryCode}'ye girdik!`,
        'background:#7b5ea7;color:white;padding:2px 8px;border-radius:4px',
        evt
      )
    })

    const offExited = eventBus.on('COUNTRY_EXITED', evt => {
      // eslint-disable-next-line no-console
      console.log(
        `%c👋 ${evt.countryCode}'den çıktık`,
        'background:#888;color:white;padding:2px 8px;border-radius:4px',
        evt
      )
    })

    return () => {
      offEntered()
      offExited()
    }
  }, [])
}
